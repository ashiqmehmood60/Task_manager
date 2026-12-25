# Task Manager

Node.js and Express app with three modules: tasks, members, and a dashboard. Data is kept in memory.

## Run

    npm ci
    npm test
    npm start

Open http://localhost:3000

## Run with Docker

    docker build -t task-manager .
    docker run -p 3000:3000 task-manager

## Before using the pipelines

In `Jenkinsfile` and `.github/workflows/cicd.yml`, replace:

- `DOCKERHUB_USER` (Jenkinsfile only): your Docker Hub username
- `APP_NAME`: the value after the `=` or `:` only, with your Azure web app name
- `APP_HOST`: the value only, with your app's domain, without https://

Azure resource group is expected to be `rg-taskapp`.
