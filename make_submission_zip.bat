@echo off
setlocal

set "ROOT=%~dp0"
for %%I in ("%ROOT%..") do set "OUTDIR=%%~fI"
set "ZIPFILE=%OUTDIR%\voiceup_submission_website.zip"

echo Creating ZIP: %ZIPFILE%
powershell -NoProfile -Command "Compress-Archive -Path '%ROOT%*' -DestinationPath '%ZIPFILE%' -Force"

if exist "%ZIPFILE%" (
  echo.
  echo SUCCESS: ZIP created at
  echo %ZIPFILE%
) else (
  echo.
  echo ERROR: ZIP was not created.
)

echo.
pause
