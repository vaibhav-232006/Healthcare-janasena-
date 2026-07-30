@echo off
setlocal enabledelayedexpansion

REM ==== EDIT THIS if your project folder is somewhere else ====
set PROJECT_DIR=C:\Users\gogan\OneDrive\Desktop\janasena
REM ==============================================================

REM Choose: LOCAL (free, offline, your 14b model) / OLLAMA_CLOUD (free,
REM level-1/lightest usage tier per Ollama's own pricing page, needs internet +
REM you're already signed in) / CLAUDE_CLOUD (uses your Anthropic API credit,
REM needs internet + API key)
set MODE=OLLAMA_CLOUD

if "%MODE%"=="CLAUDE_CLOUD" (
    set MODEL=anthropic/claude-sonnet-5
) else if "%MODE%"=="OLLAMA_CLOUD" (
    set MODEL=ollama/gpt-oss:20b-cloud
) else (
    set MODEL=ollama/qwen2.5-coder:14b
)
set MAX_TASKS=3

cd /d "%PROJECT_DIR%"

REM Make sure we're on the safe branch, not main
git rev-parse --abbrev-ref HEAD > "%TEMP%\current_branch.txt"
set /p CURRENT_BRANCH=<"%TEMP%\current_branch.txt"
if not "%CURRENT_BRANCH%"=="ai-daily-work" (
    echo You're not on the ai-daily-work branch. Switching now...
    git checkout ai-daily-work
)

echo.
echo ===========================================
echo Janasena - Starting daily coding session (up to %MAX_TASKS% tasks)
echo ===========================================
echo.

for /l %%i in (1,1,%MAX_TASKS%) do (
    echo.
    echo --- Task run %%i of %MAX_TASKS% ---
    echo.
    aider --model %MODEL% --yes-always --no-show-model-warnings --file TASKS.md --message "Read TASKS.md. Find the FIRST task under 'Today' that is not checked off with [x]. Implement it fully in this codebase, following the conventions listed under 'Notes for the agent' in TASKS.md. If tests exist, run them. When finished, edit TASKS.md to mark that task as [x] complete and add today's date next to it. Do not attempt a second task in this run."

    for /f %%c in ('python "%PROJECT_DIR%\scripts\count_remaining_tasks.py" "%PROJECT_DIR%\TASKS.md"') do set REMAINING=%%c
    if "!REMAINING!"=="0" (
        echo.
        echo All Today tasks are checked off. Stopping early.
        goto :report
    )
)

:report
echo.
echo ===========================================
echo Generating status report and sending Telegram update...
echo ===========================================
python "%PROJECT_DIR%\scripts\send_daily_report.py"

echo.
echo Done! Check Telegram for the summary.
echo Review the work with: git log --oneline -10
echo When happy, merge into main yourself with:
echo    git checkout main ^&^& git merge ai-daily-work
echo.
pause