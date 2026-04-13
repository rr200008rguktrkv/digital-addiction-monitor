import sys
import json
import os
import joblib
import pandas as pd

# 🔹 Base path
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# 🔹 Load trained model
model_path = os.path.join(BASE_DIR, "model", "addiction_model.pkl")
model = joblib.load(model_path)

# 🔹 Get input from Node
input_data = json.loads(sys.argv[1])

# 🔹 Convert categorical values (same as training)
# If already numeric, keep it
input_data["gender"] = int(input_data["gender"])
input_data["academic_work_impact"] = int(input_data["academic_work_impact"])
# 🔹 Convert into DataFrame (IMPORTANT: must match training columns)
X = pd.DataFrame([{
    "age": input_data["age"],
    "gender": input_data["gender"],
    "daily_screen_time_hours": input_data["daily_screen_time_hours"],
    "social_media_hours": input_data["social_media_hours"],
    "gaming_hours": input_data["gaming_hours"],
    "work_study_hours": input_data["work_study_hours"],
    "sleep_hours": input_data["sleep_hours"],
    "notifications_per_day": input_data["notifications_per_day"],
    "app_opens_per_day": input_data["app_opens_per_day"],
    "weekend_screen_time": input_data["weekend_screen_time"],
    "academic_work_impact": input_data["academic_work_impact"]
}])

# 🔹 Prediction
prediction = model.predict(X)[0]
probability = model.predict_proba(X)[0][1]

# 🔹 Output
result = {
    "prediction": int(prediction),
    "probability": float(probability)
}

print(json.dumps(result))