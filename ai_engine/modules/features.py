def build_feature_vector(data, questionnaire_score):
    features = {}

    features["screen_time"] = data["screen_time"]
    features["social_media"] = data["social_media"]
    features["gaming"] = data["gaming"]

    total = features["screen_time"]

    features["social_ratio"] = (
        features["social_media"] / total if total > 0 else 0
    )

    features["behavior_score"] = questionnaire_score

    return features