"""
Sends a Telegram status update summarizing today's commits on the ai-daily-work branch,
for the Janasena project. Reuses the same bot as WashXChange — the project name in the
message is how you'll tell the two updates apart in the same chat.
"""

import subprocess
from datetime import date

import requests

# ==== Same bot as WashXChange — reused on purpose ====
TELEGRAM_BOT_TOKEN = "8863810446:AAFIApg1hY5q-WNXMUuLBKOxCjeGQlTc0nQ"
TELEGRAM_CHAT_ID = "8835905042"
# =======================================================

PROJECT_DIR = r"C:\Users\gogan\OneDrive\Desktop\janasena"


def get_today_commits():
    result = subprocess.run(
        ["git", "-C", PROJECT_DIR, "log", "--since=midnight", "--pretty=format:- %s"],
        capture_output=True,
        text=True,
    )
    commits = result.stdout.strip()
    return commits if commits else "No commits made today."


def build_message():
    today = date.today().strftime("%d %b %Y")
    commits = get_today_commits()
    message = (
        f"Janasena - Daily Update ({today})\n\n"
        f"{commits}\n\n"
        f"Branch: ai-daily-work (not merged to main yet)"
    )
    return message


def send_telegram(message):
    url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage"
    payload = {"chat_id": TELEGRAM_CHAT_ID, "text": message}
    resp = requests.post(url, data=payload, timeout=15)
    print("Telegram response:", resp.status_code, resp.text)


if __name__ == "__main__":
    msg = build_message()
    print("Sending message:\n")
    print(msg)
    print()
    send_telegram(msg)