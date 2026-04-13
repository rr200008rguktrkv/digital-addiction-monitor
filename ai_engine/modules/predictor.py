import joblib
import numpy as np

model = joblib.load("model/addiction_model.pkl")

def predict(features):
    input_data = np.array([[
        features["screen_time"],
        features["social_media"],
        features["gaming"],
        features["social_ratio"],
        features["behavior_score"]
    ]])

    prediction = model.predict(input_data)[0]
    probability = model.predict_proba(input_data)[0][1]

    return prediction, probability