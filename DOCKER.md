# Running NextJob with Docker

## Prerequisites

- Docker Desktop or Docker Engine with the Compose plugin.

## Start the full stack

```bash
cp .env.docker.example .env
# Edit .env and set a strong SECRET_KEY.
docker compose up --build
```

Open the application at [http://localhost:8080](http://localhost:8080). The API is available at [http://localhost:3000](http://localhost:3000), and MongoDB is persisted in the `mongo_data` volume.

The API readiness endpoint is available at [http://localhost:3000/health](http://localhost:3000/health). It returns HTTP 200 only after MongoDB is connected.

## Useful commands

```bash
docker compose logs -f backend
docker compose ps
docker compose down
```

To remove the local database volume as well:

```bash
docker compose down -v
```

For a deployed frontend, set `VITE_API_URL` to the public backend URL before building. Because Vite embeds this value at build time, changing it requires rebuilding the frontend image.
