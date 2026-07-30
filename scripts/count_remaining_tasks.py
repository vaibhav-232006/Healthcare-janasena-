"""
Counts how many unchecked tasks ([ ]) remain under the "## Today" section of TASKS.md.
Used by daily_work.bat to decide whether to run another task or stop early.
Prints a single number.
"""

import re
import sys

tasks_file = sys.argv[1] if len(sys.argv) > 1 else "TASKS.md"

with open(tasks_file, "r", encoding="utf-8") as f:
    content = f.read()

# Grab everything from "## Today" up to the next "## " heading (or end of file)
match = re.search(r"## Today.*?(?=\n## |\Z)", content, re.DOTALL)
today_section = match.group(0) if match else ""

remaining = len(re.findall(r"-\s*\[\s*\]", today_section))
print(remaining)