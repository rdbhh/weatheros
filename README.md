# WeatherOS

Search any city and see its weather now, the next 24 hours and the week: temperature, wind, humidity, pressure, UV, air quality, sunrise and sunset. The background changes with the weather: a sunny sky, stars at night, rain, snow or a storm. Save your favourite cities to open them in one click.

**All my projects:** [reda-bouich.vercel.app](https://reda-bouich.vercel.app/)

![WeatherOS at night in Rabat](docs/night-rabat.png)

| Rain in Tokyo | On a phone |
|---|---|
| ![Rainy sky in Tokyo](docs/rain-tokyo.png) | ![WeatherOS on a phone](docs/phone.png) |

| Part | Tech | Folder |
|---|---|---|
| Frontend | React 19, Vite, Phosphor icons | [`frontend/`](frontend) |
| Backend | Laravel 12 REST API | [`backend/`](backend) |
| Database | MySQL, one `favorites` table | `backend/database/migrations` |
| Weather data | [Open-Meteo](https://open-meteo.com/) (free, no API key), CC BY 4.0 | |

## Run it locally

You need PHP 8.2+, Composer, Node 20.19+ and MySQL (XAMPP works).

### 1. Database

Start MySQL and create an empty database called `weather_app` (in phpMyAdmin: *New* → name `weather_app` → *Create*). The project expects MySQL on port 3308; change `DB_PORT` in `backend/.env` if yours differs.

### 2. Backend

```bash
cd backend
composer install
copy .env.example .env        # macOS/Linux: cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve             # http://localhost:8000
```

If your MySQL user has a password, put it in `DB_PASSWORD` in `backend/.env` before `migrate`.

### 3. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev                   # http://localhost:5173
```

The frontend calls `http://localhost:8000` by default. To change it, copy `frontend/.env.example` to `frontend/.env` and edit `VITE_API_URL`.

## API

| Method | Route | What it does |
|---|---|---|
| GET | `/api/cities?q=rab` | City suggestions (two letters or more) |
| GET | `/api/weather?lat=34.01&lon=-6.83` | Current weather, next 24 hours, 7 days, air quality |
| GET | `/api/favorites` | Saved cities |
| POST | `/api/favorites` | Save a city (`name`, `country`, `admin1`, `latitude`, `longitude`) |
| DELETE | `/api/favorites/{id}` | Remove a saved city |

## Tests

```bash
cd backend
php artisan test
```

The tests fake Open-Meteo and use an in-memory database, so they run offline. GitHub Actions builds and lints the frontend and runs these tests on every push.

## Note

Saved cities are shared by everyone using the same backend: there are no user accounts yet.
