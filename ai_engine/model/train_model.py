import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import joblib

# 🔹 Load dataset
df = pd.read_csv("my_dataset.csv")  # <-- put correct file name

print("Columns:", df.columns)

# 🔹 Clean data
df = df.dropna()

# 🔹 Define target column (CHANGE THIS)
target_column = "addicted_label"  # <-- update based on your dataset

# Drop unnecessary columns
df=df.drop(columns=["transaction_id","user_id","addiction_level","stress_level"])

#Convert gender to numeric
df["gender"]=df["gender"].map({"Male":0,"Female":1})

#Convert categorical to numeric
df["academic_work_impact"]=df["academic_work_impact"].map({"Yes":1,"No":0})

#Drop any remaining nulls
df=df.dropna()

# 🔹 Split data
X = df.drop(target_column, axis=1)
y = df[target_column]

# 🔹 Train test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# 🔹 Train model
model = RandomForestClassifier()
model.fit(X_train, y_train)

# 🔹 Predictions
y_pred = model.predict(X_test)

# 🔹 Evaluation
print("\nAccuracy:", accuracy_score(y_test, y_pred))
print("\nClassification Report:\n", classification_report(y_test, y_pred))
print("\nConfusion Matrix:\n", confusion_matrix(y_test, y_pred))

# 🔹 Save model
joblib.dump(model, "addiction_model.pkl")

print("\n✅ Model saved as addiction_model.pkl")