# MERN + Docker Demo

A minimal MERN (MongoDB, Express, React, Node) task-list app, fully containerized
with Docker Compose. The app itself is intentionally trivial — the point of this
repo is to demonstrate a clean, production-style Docker setup for a full-stack
JavaScript app: multi-stage builds, a private network, service-name DNS, and a
persistent volume.

## Prerequisites

- Docker Desktop installed and running.

That's it — no local Node.js or MongoDB installation needed. Everything runs
inside containers.

## Run it

```bash
git clone <repo>
cd mern-docker-demo
docker compose up --build
```

Then open **http://localhost:3000**.

## Endpoints

| Service  | URL                              |
|----------|-----------------------------------|
| Frontend | http://localhost:3000             |
| API      | http://localhost:5000/api/health  |
| API      | http://localhost:5000/api/tasks   |
| Mongo    | localhost:27017                   |

## Stop

```bash
docker compose down       # stop & remove containers + network
docker compose down -v    # same, plus delete the Mongo data volume
```

## Dev mode (hot reload)

```bash
docker compose -f docker-compose.dev.yml up --build
```

This runs the Express API with `nodemon` and the React app with the Vite dev
server (http://localhost:5173), with source code bind-mounted so edits reload
live. In this mode you may need to point `client/src/api.js`'s `BASE` at
`http://localhost:5000/api` (or add a Vite dev proxy), since there's no nginx
proxy in front of the dev server.

## How it works

- **Image vs. container**: a Dockerfile describes how to *build an image*
  (a snapshot of a filesystem + a command to run). `docker compose up` builds
  an image for `client` and `server` from their Dockerfiles, pulls the
  official `mongo:7` image, then starts a *container* (a running instance) of
  each.
- **Service-name networking**: Compose puts all three services on one private
  network and gives each a DNS name matching its service name. The API
  connects to Mongo via `mongodb://mongo:27017/...` — **not** `localhost` —
  because from inside the `server` container, `mongo` is the other container,
  not itself. Same idea for the nginx proxy talking to `http://server:5000`.
- **The volume**: `mongo-data:/data/db` is a named volume that persists
  outside the container's lifecycle. Data survives `docker compose down` and
  is only erased with `docker compose down -v`.
- **Multi-stage build (client)**: the client image builds the React app in a
  throwaway Node stage, then copies only the compiled static files into a
  tiny `nginx:alpine` image. The final image never contains Node, npm, or
  source code — just nginx and static assets.

## Command cheat sheet

| Command | What it does |
|---|---|
| `docker compose up --build` | Build images and start all services |
| `docker compose up -d` | Start in background (detached) |
| `docker compose down` | Stop & remove containers + network |
| `docker compose down -v` | Same, plus delete the Mongo volume |
| `docker compose logs -f server` | Follow one service's logs |
| `docker ps` | List running containers |
| `docker exec -it mern-mongo mongosh` | Open a Mongo shell in the container |
| `docker compose build --no-cache` | Rebuild ignoring layer cache |

## Common pitfalls

- Using `localhost` instead of the **service name** to connect between
  containers — the single most common mistake. The API must use `mongo`; the
  nginx proxy must use `server`.
- Copying `node_modules` into the build context instead of installing inside
  the image — prevented here by `.dockerignore`.
- Mixing up the two sides of `"3000:80"` — it's `host:container`.
- The production image (this `docker-compose.yml`) does **not** hot-reload.
  Use `docker-compose.dev.yml` for that.
