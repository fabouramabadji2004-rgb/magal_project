@echo off
REM Creates a Laravel 11 project and copies skeleton files into it.
REM Requirements: Composer, PHP installed and in PATH.

SET ROOT_DIR=%~dp0
SET PROJECT_DIR=%CD%\magal_api_l11

echo Creating Laravel 11 project in %PROJECT_DIR% ...
composer create-project laravel/laravel:^11.0 "%PROJECT_DIR%"

if NOT EXIST "%PROJECT_DIR%" (
  echo Composer create-project failed. Ensure Composer is installed and you have internet access.
  pause
  exit /b 1
)

echo Copying skeleton files into the Laravel project...
xcopy "%ROOT_DIR%magal_api\\*" "%PROJECT_DIR%\\*" /E /Y

cd "%PROJECT_DIR%"
echo Copying .env.example to .env ...
copy /Y .env.example .env

echo Running migrations...
php artisan migrate

echo Done. Start the server with: php artisan serve
pause
