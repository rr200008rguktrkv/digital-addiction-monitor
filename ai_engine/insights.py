import sys
import json
import joblib
import pandas as pd
import os
import numpy as np

# 🔥 LOAD MODEL (CORRECT PATH)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(BASE_DIR, "addiction_model_v2.pkl")
model = joblib.load(model_path)

# 🔥 READ INPUT
data = json.loads(sys.argv[1])
user = data[0]

# 🔥 SAFE FUNCTION (VERY IMPORTANT)
def safe(val):
    try:
        if val is None or val == "" or str(val).lower() == "nan":
            return 0
        return float(val)
    except:
        return 0

# 🔥 CREATE CLEAN INPUT (MATCH TRAINING FEATURES EXACTLY)
input_data = {
    "age": safe(user.get("age", 0)),
    "gender": safe(user.get("gender", 0)),
    "daily_screen_time_hours": safe(user.get("daily_screen_time_hours", 0)),
    "social_media_hours": safe(user.get("social_media_hours", 0)),
    "gaming_hours": safe(user.get("gaming_hours", 0)),
    "work_study_hours": safe(user.get("work_study_hours", 0)),
    "sleep_hours": safe(user.get("sleep_hours", 0)),
    "notifications_per_day": safe(user.get("notifications_per_day", 0)),
    "app_opens_per_day": safe(user.get("app_opens_per_day", 0)),
    "weekend_screen_time": safe(user.get("weekend_screen_time", 0)),
    "academic_work_impact": safe(user.get("academic_work_impact", 0))
}

# 🔥 CONVERT TO DATAFRAME
df = pd.DataFrame([input_data])

# 🔥 FINAL SAFETY (REMOVE ANY NaN LEFT)
df = df.fillna(0)

# 🔥 PREDICTION
prediction = model.predict(df)[0]
probability = model.predict_proba(df)[0][1]

# 🔥 SMART SUGGESTIONS
suggestions = []

if input_data["sleep_hours"] < 6:
    suggestions.append("Improve sleep cycle")

if input_data["social_media_hours"] > 4:
    suggestions.append("Reduce social media usage")

if input_data["daily_screen_time_hours"] > 8:
    suggestions.append("Reduce overall screen time")

if input_data["notifications_per_day"] > 80:
    suggestions.append("Turn off unnecessary notifications")

if not suggestions:
    suggestions.append("Good balance maintained")

# 🔥 USER TYPE (FIXED LOGIC)

if input_data["social_media_hours"] > 3:
    user_type = "Social Media User"

elif input_data["gaming_hours"] > 2:
    user_type = "Gamer"

elif input_data["work_study_hours"] > 6:
    user_type = "Workaholic"

elif input_data["daily_screen_time_hours"] < 3:
    user_type = "Minimal User"

else:
    user_type = "Balanced User"

# 🔥 FINAL OUTPUT
result = {
    "prediction": int(prediction),
    "confidence": round(float(probability), 2),
    "level": "High" if prediction == 1 else "Low",
    "type": user_type,
    "suggestions": suggestions
}

print(json.dumps(result))