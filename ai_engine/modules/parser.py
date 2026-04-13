import re


def extract_time_robust(text):
    text = text.lower()

    # Match "1 hr 45 mins"
    match = re.search(r'(\d+)\s*hr.*?(\d+)\s*min', text)
    if match:
        h = int(match.group(1))
        m = int(match.group(2))
        return h * 60 + m

    # Match only minutes
    match = re.search(r'(\d+)\s*min', text)
    if match:
        return int(match.group(1))

    return 0


def parse_usage_data(text):
    total_time = extract_time_robust(text)

    return {
        "screen_time": total_time,
        "social_media": 0,
        "gaming": 0
    }