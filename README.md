# OrbAI

A startup for lead generation tailored for the Indian market in its MVP phase.

## Folder Structure
    orb-ai/
    ├── orb-ai-backend/
    │   ├── .env.example              
    │   ├── src/                 
    │   ├── prisma/              
    │   └── Dockerfile           
    ├── orb-ai-frontend/
    │   ├──.env.example                 
    │   ├── src/
    │   └── Dockerfile           
    ├── docker-compose.yml       
    └── .env.example             

- ./docker-compose.yml: To set the backend and build frontend. Create the container all services and link them with docker's network.

- */.env.example: Contains the template for the environement variables. ./backend/.env.example be the example only for the backend variables the same is true for frontend, this is done to ensure separation of concerns. 
The example in the root is for docker-compose.yml or any other global information.

- */src/: Will house the main source code to keep code away from configs.

- */Dockerfile: Will define how to build that particular component of the project for docker-compose.yml.

Whenever extending the app update the README.MD to reflect the changes.