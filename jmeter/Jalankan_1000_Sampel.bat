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
  exit /b 1
)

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
where java >nul 2>nul
if %errorlevel%==0 goto :RUN_JM

echo [ERROR] Java / JDK tidak ditemukan.
exit /b 1

:FOUND_JAVA
set "PATH=%JAVA_HOME%\bin;%PATH%"

:RUN_JM
if exist "%~dp0hasil-1000\sprint4-1000.jtl" del /f /q "%~dp0hasil-1000\sprint4-1000.jtl"
if exist "%~dp0hasil-1000\html-report" rmdir /s /q "%~dp0hasil-1000\html-report"
if not exist "%~dp0hasil-1000" mkdir "%~dp0hasil-1000"

echo [1000-SAMPLE TEST] Target: https://wadira-warung.vercel.app
echo Komposisi: TG-01 (160) + TG-02 (80) + TG-03 (40) + TG-05 Load 40x6x3 (720) = 1000 sampel
call "%JMETER_BAT%" -n -t "%~dp0Wadira_Sprint4_Full_TestPlan.jmx" -JUSERS=10 -JLOOPS=2 -JSTRESS_USERS=40 -JSTRESS_LOOPS=6 -JRAMP_TIME=10 -l "%~dp0hasil-1000\sprint4-1000.jtl" -e -o "%~dp0hasil-1000\html-report"
