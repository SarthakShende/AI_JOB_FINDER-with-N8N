import requests
from backend.config import N8N_WEBHOOK_URL

def call_n8n(skills: list[str], experience: int):
    payload = {
        "skills": skills,
        "experience": experience
    }
    r = requests.post(N8N_WEBHOOK_URL, json=payload, timeout=10)
    r.raise_for_status()
    return r.json()