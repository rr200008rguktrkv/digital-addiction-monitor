import streamlit as st
import matplotlib.pyplot as plt

from modules.ocr_module import preprocess_image, extract_text
from modules.parser import parse_usage_data
from modules.features import build_feature_vector
from modules.predictor import predict
from modules.questionnaire import calculate_score

st.set_page_config(page_title="Digital Addiction Monitor", layout="centered")

st.title("📱 AI Digital Addiction Monitoring System")

st.markdown("Analyze your digital usage and get addiction insights")

# ---------------- INPUT ----------------
option = st.radio("Choose Input Method", ["Upload Screenshot", "Manual Entry"])

data = {}

# ---------- OCR INPUT ----------
if option == "Upload Screenshot":
    file = st.file_uploader("Upload Digital Wellbeing Screenshot")

    if file:
        image = preprocess_image(file)
        text = extract_text(image)

        st.subheader("📄 Extracted Text")
        st.text_area("", text, height=150)

        data = parse_usage_data(text)

# ---------- MANUAL INPUT ----------
else:
    st.subheader("✍️ Enter Usage Data")

    data["screen_time"] = st.number_input("Screen Time (minutes)", 0)
    data["social_media"] = st.number_input("Social Media (minutes)", 0)
    data["gaming"] = st.number_input("Gaming (minutes)", 0)

# ---------------- QUESTIONNAIRE ----------------
st.subheader("🧠 Behavior Assessment")

questions = [
    "Do you feel anxious without your phone?",
    "Do you use phone before sleeping?",
    "Do you spend more time than intended?",
    "Do you ignore responsibilities due to phone?",
    "Do you feel addicted to social media?"
]

answers = []
for q in questions:
    ans = st.slider(q, 1, 5)
    answers.append(ans)

score = calculate_score(answers)

# ---------------- ANALYSIS ----------------
if st.button("🔍 Analyze Addiction"):

    if "screen_time" not in data or data["screen_time"] == 0:
        st.warning("⚠️ Please provide valid data")
    else:
        features = build_feature_vector(data, score)
        prediction, prob = predict(features)

        st.subheader("📊 Result")

        if prediction == 1:
            st.error(f"⚠️ High Addiction Risk ({prob*100:.2f}%)")
        else:
            st.success(f"✅ Low Addiction Risk ({prob*100:.2f}%)")

        # ---------------- GRAPH ----------------
        st.subheader("📈 Usage Breakdown")

        labels = ["Social Media", "Gaming", "Other"]
        other = data["screen_time"] - (data["social_media"] + data["gaming"])
        values = [data["social_media"], data["gaming"], other]

        fig, ax = plt.subplots()
        ax.pie(values, labels=labels, autopct='%1.1f%%')
        st.pyplot(fig)

        # ---------------- INSIGHTS ----------------
        st.subheader("💡 Insights")

        if data["screen_time"] > 180:
            st.warning("📵 Reduce screen time! It is too high.")

        if score > 20:
            st.warning("🧠 Behavioral addiction indicators are high.")

        if data["social_media"] > data["screen_time"] * 0.5:
            st.warning("📱 Too much time on social media!")

        st.success("✅ Try digital detox for better productivity!")