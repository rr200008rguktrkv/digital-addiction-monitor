import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib

# 🔹 Load dataset
df = pd.read_csv("my_dataset.csv")

print("Columns:", df.columns)

# 🔹 Clean
df = df.dropna()

# 🔹 Ensure required columns exist
required_cols = [
    "age", "gender", "daily_screen_time_hours",
    "social_media_hours", "gaming_hours",
    "work_study_hours", "sleep_hours",
    "notifications_per_day", "app_opens_per_day",
    "weekend_screen_time", "academic_work_impact",
    "addicted_label"
]

df = df[required_cols]

# 🔹 Convert categorical
df["gender"] = df["gender"].map({"Male": 0, "Female": 1})
df["academic_work_impact"] = df["academic_work_impact"].map({"Yes": 1, "No": 0})

# 🔹 Drop null again
df = df.dropna()

# 🔹 Split
X = df.drop("addicted_label", axis=1)
y = df["addicted_label"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 🔹 Train
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 🔹 Accuracy
acc = model.score(X_test, y_test)
print("Accuracy:", acc)

# 🔥 SAVE NEW MODEL (IMPORTANT: NOT OVERWRITING)
joblib.dump(model, "addiction_model_v2.pkl")

print("✅ New model saved as addiction_model_v2.pkl")