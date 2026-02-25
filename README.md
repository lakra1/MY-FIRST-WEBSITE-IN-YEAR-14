# Young Architect — Portfolio

Local run:

1. Install dependencies:

```bash
cd "e:\coding\html course"
npm install
```

2. Start server:

```bash
npm start
# then open http://localhost:3000
```

The site is served from `/site` and a simple `/api/contact` endpoint accepts JSON POSTs.

Deployment options

- Quick container deploy (any Docker host): build the Docker image and run.

```bash
# build image
docker build -t young-architect-portfolio:latest .
# run locally
docker run -p 3000:3000 young-architect-portfolio:latest
```

- Heroku / Render / Railway: you can deploy the project root. The `Procfile` and `Dockerfile` are included.

- GitHub Actions + Docker Hub: a workflow template is added at `.github/workflows/deploy-dockerhub.yml`. To use it, set the `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` repository secrets and push to `main`.

If you want, I can: create a Git repo here and open a branch, or help set up one of the providers above. Tell me which provider you'd like and I will prepare the next steps.
