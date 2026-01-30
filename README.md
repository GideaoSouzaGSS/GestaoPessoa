# MyList

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.2.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Environment configuration (runtime) 🔧

This project supports runtime environment configuration so the *same image* can be deployed in LOCAL, RC, or PROD and pick the correct settings automatically.

- The server exposes `/env.json` (served dynamically from `process.env`) which the app fetches on startup.
- Useful environment variables:
  - `APP_ENV` — one of `LOCAL` | `RC` | `PROD` (fallback: `NODE_ENV` or `LOCAL`)
  - `API_URL` — base URL of the backend API

Two ways to provide `env.json` to the browser:

1. When using the built-in Express server (SSR) the server returns the values from `process.env` automatically via `/env.json`.
2. When serving static files (e.g., NGINX), generate `browser/env.json` at container start using the helper script `docker/generate-env.js`:

```bash
# inside container, after build and before starting the static server
node docker/generate-env.js
```

Example `docker-compose.yml` snippet:

```yaml
services:
  web:
    image: myapp:latest
    environment:
      - APP_ENV=RC
      - API_URL=https://rc.api.example.com
    command: ["node", "server.js"] # or run generate-env + nginx
```

This approach ensures the Angular app reads the correct configuration for the environment at runtime, so you don't need separate images per environment.

---

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
