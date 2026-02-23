# OrbAI

A startup for lead generation tailored for the Indian market in its MVP phase.

## Folder Structure

    orb-ai/
    ├── orb-ai-backend/
    │   ├── .env.example
    │   ├── src/
    │   │   ├ middleware/
    │   │   ├ db/
    │   │   ├ controllers/
    │   │   ├ services/
    │   │   ├ routes/
    │   │   └ server.js
    │   └── Dockerfile
    ├── orb-ai-frontend/
    │   ├──.env.example
    │   ├── src/
    │   └── Dockerfile
    ├── docker-compose.yml
    └── .env.example

### Root directory

- `./docker-compose.yml`: Orchestrates backend and frontend services, building images and linking containers on a shared Docker network.

- `/.env.example` (root): Template for any global environment variables, including those used by `docker-compose.yml`.

### Backend (`orb-ai-backend`)

- `/.env.example` (backend): Example configuration for backend-specific environment variables.

- `/src/`: Houses the main backend source code, separated from configuration.

- `/Dockerfile`: Defines how to build the backend service image for use in `docker-compose.yml`.

- `src/server.js`: Entry point that validates the environment, initializes the database connection, and starts the Express server.

- `src/db/`: Contains the Prisma client instance; the single source of truth for database access.

- `src/routes/`: Defines API endpoints and maps URLs to controllers.

- `src/controllers/`: Handles request/response cycles, extracting data and sending standardized JSON responses.

- `src/services/`: Core logic layer where database queries (Prisma) and external API calls (AI) occur.

- `src/middleware/`: Global guardrails, including centralized error handling, authentication, and request logging.

### Frontend (`orb-ai-frontend`)

- `/.env.example` (frontend): Template for frontend-specific environment variables.

- `/src/`: Contains the frontend source code.

- `/Dockerfile`: Defines how to build the frontend service image for `docker-compose.yml`.

Update the folder structure whenever major changes are made.

## Response Standard for APIs

### General Principles

- Consistency: Every response is a JSON object.
- Predictability: The statusCode is always present in the body to allow the frontend to handle logic without always parsing headers.
- Security: Internal stack traces and raw database errors are never exposed in the error or details fields.
- Verbosity: The details field is used to provide actionable context for the UI (e.g., field-specific validation).

### Success Response (2xx)

Used for successful operations. The data fleld holds the primary payload.

#### Structure:

statusCode: Integer (e.g., 200, 201)

message: String (Human-readable success summary)

data: Object/Array (The requested resource)

```JSON
{
    "statusCode": 200,
    "message": "Resource retrieved successfully",
    "data": {
        "user": {
            "id": "usr_123",
            "email": "lead@orbai.com"
        }
    }
}
```

### Error Response (4xx/5xx)

Used for any failure. The details object is flexible to support different failure contexts, specifically designed to help the frontend map errors to UI components.

Structure:

statusCode: Integer (e.g., 400, 401, 403, 404, 429, 500)

error: String (Human-readable error message)

details: Object | null (Context-specific data for UI logic)

1.  Validation Error (400)
    Used when the client sends invalid data. details maps the field name to the error message.

    ```JSON
    {
        "statusCode": 400,
        "error": "Validation failed",
        "details": {
            "email": "Invalid email format",
            "password": "Password must be at least 8 characters",
            "terms": "You must accept the terms of service"
        }
    }
    ```

2.  Conflict / Business Logic Error (409)
    Used when the request is valid but conflicts with current server state (e.g., subscription issues).

    ```JSON
    {
        "statusCode": 409,
        "error": "Upgrade failed",
        "details": {
            "reason": "outstanding_balance",
            "amountDue": 29.99,
            "actionUrl": "/billing/pay"
        }
    }
    ```

3.  Internal Server Error (500)
    Standard fallback for unhandled exceptions.

    ```JSON
    {
        "statusCode": 500,
        "error": "An unexpected error occurred",
        "details": null
    }
    ```

Middleware: The Centralized Error Handler in backend/src/middleware/ is the only place allowed to send error responses.

Logging: Full stack traces must be logged to the server, but only the sanitized JSON above is returned to the client.

Whenever extending the app update the README.MD to reflect the changes.
