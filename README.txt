# Magal Project — Laravel 11 + React setup
This archive includes:
- magal_api/  -> your Laravel skeleton files (models, controllers, migrations, routes)
- magal_front/ -> React app
- setup_laravel11.bat / setup_laravel11.sh -> create a Laravel 11 project locally and copy files
- frontend_setup.bat / frontend_setup.sh -> install frontend dependencies

Windows:
1) Run setup_laravel11.bat (requires Composer + PHP).
2) Edit magal_api_l11/.env and set DB credentials, then run: php artisan serve
3) For frontend: run frontend_setup.bat then npm start inside magal_front

Linux/macOS:
1) chmod +x setup_laravel11.sh && ./setup_laravel11.sh
2) Edit magal_api_l11/.env and set DB credentials, then: php artisan serve
3) Frontend: chmod +x frontend_setup.sh && ./frontend_setup.sh then npm start in magal_front
