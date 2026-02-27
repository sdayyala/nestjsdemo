# Commerce POC (Nest.js + Express)

Endpoints:

- `GET /` -> "Hello from Commerce POC!"
- `GET /health` -> `{ status: "ok" }`
- `GET /products` -> mock products array

Local run (dev):

```bash
npm install
npm run start:dev
```

Build & run:

```bash
npm install
npm run build
npm start
```

Docker build & run:

```bash
docker build -t commerce-poc .
docker run -p 3000:3000 commerce-poc
```
