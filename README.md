# Movies Website

A simple movie discovery web application built with Django (backend) and React (frontend) that uses the OMDb API to search for movie data.

## Tech stack

- Backend: Django 6.x
- Database: SQLite (default)
- Admin UI: Django Admin (customized)
- API: OMDb API ([http://www.omdbapi.com](http://www.omdbapi.com))
- Frontend: HTML, CSS, React.js, JavaScript

## Features

- Search movies using the OMDb API
- Save favorite movies (or local caching) via Django models
- Customized Django admin for managing saved movies and app data
- Responsive React frontend for browsing/searching movies

## Requirements

- Python 3.10+ (recommended)
- Node.js 16+ / npm or yarn
- Django 6.x
- OMDb API key (free/paid plan) — get one from: [OMDb API key signup](http://www.omdbapi.com/apikey.aspx)

## Quickstart (development)

Note: adjust paths/commands below to match how your repo is structured (for example if frontend is inside `/frontend` or `/client`). The instructions assume a typical split: a Django project root and a React app in a `frontend/` directory.

1. Clone the repo
   ```
   git clone https://github.com/Harshahir100/movieswebsite.git
   cd movieswebsite
   ```

2. Backend setup (Django)
   - Create and activate a virtual environment
     ```
     python -m venv .venv
     # macOS / Linux
     source .venv/bin/activate
     # Windows (PowerShell)
     .venv\Scripts\Activate.ps1
     ```
   - Install Python dependencies
     ```
     pip install -r requirements.txt
     ```
     If you don't have a requirements file, typical packages are:
     - Django==6.x
     - djangorestframework (if using DRF)
     - python-dotenv (optional)
   - Configure environment variables
     Create a `.env` file or export variables in your shell. At minimum configure:
     ```
     OMDB_API_KEY=your_omdb_api_key_here
     DJANGO_SECRET_KEY=replace_with_a_secure_value
     DEBUG=True
     ```
     If you use django-environ or python-dotenv, ensure the project loads `.env`.

   - Run migrations and create superuser
     ```
     python manage.py migrate
     python manage.py createsuperuser
     ```
   - Start the Django development server
     ```
     python manage.py runserver
     ```

3. Frontend setup (React)
   - If the React app is in `frontend/`:
     ```
     cd frontend
     npm install
     npm start
     ```
   - The app will usually open at http://localhost:3000 and talk to the Django backend at http://localhost:8000 (configure proxy or CORS if needed).

## Environment / Configuration

- OMDb API key:
  - Store the key in an environment variable `OMDB_API_KEY` or in Django settings via `.env`.
  - Example usage within Django:
    ```
    import os
    OMDB_KEY = os.getenv("OMDB_API_KEY")
    ```
- CORS: If frontend and backend run on different origins during development, enable CORS (e.g., using `django-cors-headers`).

## API usage (example)

The app uses the OMDb API to fetch movie data. A typical request to OMDb looks like:
```
https://www.omdbapi.com/?apikey=YOUR_KEY&s=batman&type=movie
```
Your Django backend may proxy requests or call the OMDb API server-side and return results to the React frontend. Adjust examples to match your implemented endpoints (e.g., `/api/search/?q=batman`).

Example curl (if your backend exposes a search endpoint):
```
curl "http://localhost:8000/api/search/?q=inception"
```

## Admin

Visit Django admin at:
```
http://localhost:8000/admin/
```
Login with the superuser you created. The admin UI has been customized to manage movies and other related models.

## Production notes

- Set `DEBUG=False` and configure `ALLOWED_HOSTS`.
- Configure a production-ready database if needed (Postgres recommended).
- Collect static files:
  ```
  python manage.py collectstatic
  ```
- Build the React frontend for production:
  ```
  cd frontend
  npm run build
  ```
  Serve the built static files via Django (django-whitenoise) or from a static file server / CDN.

## Contributing

- Fork the repository
- Create a feature branch: `git checkout -b feat/some-feature`
- Commit changes: `git commit -m "Add some feature"`
- Push and open a pull request

Include tests and update the README where necessary.

## Troubleshooting

- If you get CORS errors, ensure `django-cors-headers` is installed and configured, or set up a proxy in the React dev server.
- If OMDb returns rate-limit errors, check your API plan and key usage.

## License

Add your preferred license (e.g., MIT). Example:
```
MIT License
```

## Contact

Maintainer: Harshahir100  
Repo: [https://github.com/Harshahir100/movieswebsite](https://github.com/Harshahir100/movieswebsite)

---

I've prepared this README.md with setup, development, and deployment guidance. Next step: commit this file to your repository (for example `git add README.md && git commit -m "Add README" && git push`) or tell me if you want the README adjusted (add badges, screenshots, exact endpoints, or environment structure) and I will update it.
