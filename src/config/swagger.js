
const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "WorkSphere API",
      version: "1.0.0",
      description: "Multi-tenant project management REST API"
    },
    servers: [{ url: "/" }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    },
    security: [{ bearerAuth: [] }],
    paths: {
      "/api/health": {
        get: {
          security: [],
          summary: "Check API health",
          responses: {
            "200": { description: "API is running" }
          }
        }
      },
      "/api/auth/register": {
        post: {
          security: [],
          summary: "Register a user",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["firstName", "lastName", "email", "password"],
                  properties: {
                    firstName: { type: "string", minLength: 2, maxLength: 50 },
                    lastName: { type: "string", minLength: 2, maxLength: 50 },
                    email: { type: "string", format: "email" },
                    password: { type: "string", minLength: 8, maxLength: 128 }
                  }
                },
                example: {
                  firstName: "Evelyn",
                  lastName: "Kassab",
                  email: "evelyn@example.com",
                  password: "StrongPass123!"
                }
              }
            }
          },
          responses: {
            "201": { description: "User registered" }
          }
        }
      },
      "/api/auth/login": {
        post: {
          security: [],
          summary: "Login",
          responses: {
            "200": { description: "Login successful" }
          }
        }
      },
      "/api/auth/refresh": {
        post: {
          security: [],
          summary: "Refresh access token",
          responses: {
            "200": { description: "Token refreshed" }
          }
        }
      },
      "/api/organizations": {
        get: {
          summary: "List organizations",
          responses: {
            "200": { description: "Organizations retrieved" }
          }
        },
        post: {
          summary: "Create organization",
          responses: {
            "201": { description: "Organization created" }
          }
        }
      },
      "/api/organizations/{id}": {
        get: {
          summary: "Get organization",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } }
          ],
          responses: {
            "200": { description: "Organization retrieved" }
          }
        },
        patch: {
          summary: "Update organization",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } }
          ],
          responses: {
            "200": { description: "Organization updated" }
          }
        },
        delete: {
          summary: "Delete organization",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } }
          ],
          responses: {
            "200": { description: "Organization deleted" }
          }
        }
      },
      "/api/projects": {
        get: {
          summary: "List projects",
          parameters: [
            { name: "organizationId", in: "query", required: true, schema: { type: "string" } }
          ],
          responses: {
            "200": { description: "Projects retrieved" }
          }
        },
        post: {
          summary: "Create project",
          responses: {
            "201": { description: "Project created" }
          }
        }
      },
      "/api/projects/{id}": {
        get: {
          summary: "Get project",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } }
          ],
          responses: {
            "200": { description: "Project retrieved" }
          }
        },
        patch: {
          summary: "Update project",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } }
          ],
          responses: {
            "200": { description: "Project updated" }
          }
        },
        delete: {
          summary: "Delete project",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } }
          ],
          responses: {
            "200": { description: "Project deleted" }
          }
        }
      },
      "/api/tasks": {
        get: {
          summary: "List tasks",
          parameters: [
            { name: "organizationId", in: "query", required: true, schema: { type: "string" } }
          ],
          responses: {
            "200": { description: "Tasks retrieved" }
          }
        },
        post: {
          summary: "Create task",
          responses: {
            "201": { description: "Task created" }
          }
        }
      },
      "/api/tasks/{id}": {
        get: {
          summary: "Get task",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } }
          ],
          responses: {
            "200": { description: "Task retrieved" }
          }
        },
        patch: {
          summary: "Update task",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } }
          ],
          responses: {
            "200": { description: "Task updated" }
          }
        },
        delete: {
          summary: "Delete task",
          parameters: [
            { name: "id", in: "path", required: true, schema: { type: "string" } }
          ],
          responses: {
            "200": { description: "Task deleted" }
          }
        }
      }
    }
  },
  apis: []
};

module.exports = swaggerJsdoc(options);
