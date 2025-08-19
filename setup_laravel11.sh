#!/bin/bash
# Creates a Laravel 11 project and copies skeleton files into it.
# Requirements: composer, php

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
PROJECT_DIR="$ROOT_DIR/magal_api_l11"

echo "Creating Laravel 11 project in $PROJECT_DIR ..."
composer create-project laravel/laravel:^11.0 "$PROJECT_DIR"

if [ ! -d "$PROJECT_DIR" ]; then
  echo "Composer create-project failed. Ensure composer is installed and you have internet access."
  exit 1
fi

echo "Copying skeleton files into the Laravel project..."
cp -r "$ROOT_DIR/magal_api/"* "$PROJECT_DIR/"

cd "$PROJECT_DIR"
echo "Copying .env.example to .env ..."
cp -f .env.example .env

echo "Running migrations..."
php artisan migrate

echo "Done. Start the server with: php artisan serve"
