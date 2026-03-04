@echo off
setlocal ENABLEDELAYEDEXPANSION

:: Generate random number between 1 and 10
set /a target=%RANDOM% %% 10 + 1

:guess_loop
set "guess="
set /p "guess=Guess a number between 1 and 10: "

:: Basic numeric check
for /f "delims=0123456789" %%A in ("%guess%") do (
  echo Please enter a whole number.
  goto guess_loop
)

if "%guess%"=="" goto guess_loop

if %guess% LSS %target% (
  echo Wrong guess! Too Low!
  goto guess_loop
) else if %guess% GTR %target% (
  echo Wrong guess! Too High!
  goto guess_loop
) else (
  echo Correct! Good job!
)

endlocal

