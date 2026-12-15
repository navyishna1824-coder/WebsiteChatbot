import json
import random
import re
from difflib import SequenceMatcher

with open("intents.json", "r", encoding="utf-8") as file:
    intents = json.load(file)["intents"]


def normalize(text):
    text = text.lower()
    text = re.sub(r"[^a-z0-9\s]", "", text)
    return " ".join(text.split())


def get_response(user_message):
    message = normalize(user_message)

    if not message:
        return "Please type a question."

    # First: exact match
    for intent in intents:
        for pattern in intent["patterns"]:
            normalized_pattern = normalize(pattern)

            if message == normalized_pattern:
                return random.choice(intent["responses"])

    # Second: phrase match within a longer message
    for intent in intents:
        for pattern in intent["patterns"]:
            normalized_pattern = normalize(pattern)

            if len(normalized_pattern) >= 5:
                if normalized_pattern in message:
                    return random.choice(intent["responses"])

    # Third: fuzzy matching for likely typos
    best_score = 0
    best_intent = None

    for intent in intents:
        for pattern in intent["patterns"]:
            normalized_pattern = normalize(pattern)

            score = SequenceMatcher(
                None, message, normalized_pattern
            ).ratio()

            if score > best_score:
                best_score = score
                best_intent = intent

    if best_intent and best_score >= 0.85:
        return random.choice(best_intent["responses"])

    return "Sorry, I didn't understand that. Could you ask in another way?"