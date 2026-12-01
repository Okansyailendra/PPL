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
  pause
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

echo Menggunakan Java:
java -version
echo Membuka Apache JMeter GUI dengan Wadira_Sprint4_Full_TestPlan.jmx ...
call "%JMETER_BAT%" -t "%~dp0Wadira_Sprint4_Full_TestPlan.jmx"
