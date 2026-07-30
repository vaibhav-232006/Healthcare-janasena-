"""
Sends a Telegram status update summarizing today's commits on the ai-daily-work branch,
for the Janasena project. Reuses the same bot as WashXChange — the project name in the
message is how you'll tell the two updates apart in the same chat.
"""

import os
import subprocess
from datetime import date

import requests

# Read from environment variables instead of hardcoding — keeps secrets out of git.
# Set these once with: setx TELEGRAM_BOT_TOKEN "your-token"  and  setx TELEGRAM_CHAT_ID "your-id"
TELEGRAM_BOT_TOKEN = os.environ.get("TELEGRAM_BOT_TOKEN")
TELEGRAM_CHAT_ID = os.environ.get("TELEGRAM_CHAT_ID")

if not TELEGRAM_BOT_TOKEN or not TELEGRAM_CHAT_ID:
    raise SystemExit(
        "Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID environment variable. "
        "Set them with setx, then reopen your terminal."
    )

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