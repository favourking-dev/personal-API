Project Overview

This is a simple REST API built using Node.js and Express. It provides endpoints for health checks and personal information.

The API is deployed on AWS EC2 and served publicly using Nginx as a reverse proxy.

Live URL

http://18.197.114.56

How to Run Locally
git clone https://github.com/favourking-dev/personal-api.git
cd personal-API
npm install
node index.js

API Endpoints
GET /
{ "message": "API is running" }
GET /health
{ "message": "healthy" }
GET /me
{
  "name": "Favour Nnennaya Azunda",
  "email": "kingsleyfavour1974@gmail.com",
  "github": "https://github.com/favourking-dev"
}

Tech Stack
Node.js
Express
AWS EC2
Nginx
PM2

Status

✔ API running
✔ Publicly accessible
✔ Production-ready setup


