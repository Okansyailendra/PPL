@echo off
setlocal enabledelayedexpansion

set "JMETER_BAT="
if exist "%~dp0apache-jmeter-5.6.3\bin\jmeter.bat" set "JMETER_BAT=%~dp0apache-jmeter-5.6.3\bin\jmeter.bat"
if not defined JMETER_BAT if exist "%~dp0..\..\jmeter\apache-jmeter-5.6.3\bin\jmeter.bat" set "JMETER_BAT=%~dp0..\..\jmeter\apache-jmeter-5.6.3\bin\jmeter.bat"
if not defined JMETER_BAT if defined JMETER_HOME if exist "%JMETER_HOME%\bin\jmeter.bat" set "JMETER_BAT=%JMETER_HOME%\bin\jmeter.bat"
if not defined JMETER_BAT for %%J in (jmeter.bat jmeter) do (
  where %%J >nul 2>nul && if not defined JMETER_BAT set "JMETER_BAT=%%J"
)
if not defined JMETER_BAT (
  echo [ERROR] Apache JMeter 5.6.3 belum ditemukan.
  echo Ekstrak apache-jmeter-5.6.3 ke folder ini atau set variabel environment JMETER_HOME.
  if /i not "%~2"=="noopen" pause
  exit /b 1
)

rem Deteksi Java otomatis (prioritaskan JDK 17 LTS dari Bubblewrap jika belum ada JAVA_HOME)
if defined JAVA_HOME if exist "%JAVA_HOME%\bin\java.exe" goto :FOUND_JAVA

for /d %%D in ("%USERPROFILE%\.bubblewrap\jdk\jdk-*") do (
  if exist "%%~fD\bin\java.exe" (
    set "JAVA_HOME=%%~fD"
    goto :FOUND_JAVA
  )
)
for /d %%D in ("C:\Program Files\Eclipse Adoptium\jdk-*") do (
  if exist "%%~fD\bin\java.exe" (
    set "JAVA_HOME=%%~fD"
    goto :FOUND_JAVA
  )
)
for /d %%D in ("C:\Program Files\Java\jdk-*") do (
  if exist "%%~fD\bin\java.exe" (
    set "JAVA_HOME=%%~fD"
    goto :FOUND_JAVA
  )
)
where java >nul 2>nul
if %errorlevel%==0 goto :RUN_PATH_JAVA

echo [ERROR] Java / JDK belum ditemukan di sistem maupun %%USERPROFILE%%\.bubblewrap\jdk.
echo Silakan install OpenJDK dari folder ini (OpenJDK25U-jdk_x64_windows_hotspot_25.0.5_8.msi) atau pastikan JAVA_HOME mengarah ke JDK 17/21.
if /i not "%~2"=="noopen" pause
exit /b 1

:FOUND_JAVA
set "PATH=%JAVA_HOME%\bin;%PATH%"
:RUN_PATH_JAVA

set "MODE=%~1"
set "PROPS="
if /i "%MODE%"=="local" (
  set "PROPS=-JPROTOCOL=http -JBASE_HOST=localhost -JBASE_PORT=3000"
  echo [MODE LOKAL] Target: http://localhost:3000
) else (
  echo [MODE PRODUKSI] Target: https://wadira-warung.vercel.app
)

if exist "%~dp0hasil\sprint4-result.jtl" del /f /q "%~dp0hasil\sprint4-result.jtl"
if exist "%~dp0hasil\html-report" rmdir /s /q "%~dp0hasil\html-report"
if not exist "%~dp0hasil" mkdir "%~dp0hasil"

echo Menjalankan Apache JMeter Sprint 4 Non-GUI Load Test...
call "%JMETER_BAT%" -n -t "%~dp0Wadira_Sprint4_Full_TestPlan.jmx" %PROPS% -l "%~dp0hasil\sprint4-result.jtl" -e -o "%~dp0hasil\html-report"
if errorlevel 1 (
  echo [GAGAL] Eksekusi JMeter bermasalah.
  if /i not "%~2"=="noopen" pause
  exit /b 1
)

echo.
echo [SELESAI] Laporan HTML Dashboard tersedia di:
echo %~dp0hasil\html-report\index.html
if /i not "%~2"=="noopen" if exist "%~dp0hasil\html-report\index.html" start "" "%~dp0hasil\html-report\index.html"
