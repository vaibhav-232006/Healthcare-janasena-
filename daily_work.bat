@echo off
setlocal enabledelayedexpansion

REM ==== EDIT THIS if your project folder is somewhere else ====
set PROJECT_DIR=C:\Users\gogan\OneDrive\Desktop\janasena
REM ==============================================================

REM Choose: LOCAL (free, offline, your 14b model) / OLLAMA_CLOUD (free with usage
REM limits, needs internet + you're already signed in, qwen3-coder:480b) /
REM CLAUDE_CLOUD (uses your Anthropic API credit, needs internet + API key)
set MODE=OLLAMA_CLOUD

if "%MODE%"=="CLAUDE_CLOUD" (
    set MODEL=anthropic/claude-sonnet-5
) else if "%MODE%"=="OLLAMA_CLOUD" (
    set MODEL=ollama/qwen3-coder:480b-cloud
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
    echo --- Task run %%i of %MAX_TASKS% ---
    aider --model %MODEL% --yes-always --no-show-model-warnings --file TASKS.md --message "Read TASKS.md. Find the FIRST task under 'Today' that is not checked off with [x]. Implement it fully in this codebase, following the conventions listed under 'Notes for the agent' in TASKS.md. If tests exist, run them. When finished, edit TASKS.md to mark that task as [x] complete and add today's date next to it. If there are no unchecked tasks left under Today, do not change any code and just reply with the exact text NO_TASKS_LEFT. Do not attempt a second task in this run." > "%TEMP%\aider_output_janasena_%%i.txt" 2>&1
    type "%TEMP%\aider_output_janasena_%%i.txt"
    findstr /C:"NO_TASKS_LEFT" "%TEMP%\aider_output_janasena_%%i.txt" >nul
    if !errorlevel! equ 0 (
        echo.
        echo No tasks left for today. Stopping early.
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
