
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
            "201": { description: "User registered" },
            "400": { description: "Validation failed" }
          }
        }
      },
      "/api/auth/login": {
        post: {
          security: [],
          summary: "Login",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email", "password"],
                  properties: {
                    email: { type: "string", format: "email" },
                    password: { type: "string", minLength: 1 }
                  }
                },
                example: {
                  email: "evelyn@example.com",
                  password: "StrongPass123!"
                }
              }
            }
          },
          responses: {
            "200": { description: "Login successful" },
            "400": { description: "Validation failed" },
            "401": { description: "Invalid credentials" }
          }
        }
      },
      "/api/auth/refresh": {
        post: {
          security: [],
          summary: "Refresh access token",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["refreshToken"],
                  properties: {
                    refreshToken: { type: "string" }
                  }
                },
                example: {
                  refreshToken: "YOUR_REFRESH_TOKEN"
                }
              }
            }
          },
          responses: {
            "200": { description: "Token refreshed" },
            "401": { description: "Invalid or expired refresh token" }
          }
        }
      },
      "/api/auth/logout": {
        post: {
          security: [],
          summary: "Logout",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["refreshToken"],
                  properties: {
                    refreshToken: { type: "string" }
                  }
                },
                example: {
                  refreshToken: "YOUR_REFRESH_TOKEN"
                }
              }
            }
          },
          responses: {
            "200": { description: "Logged out successfully" }
          }
        }
      },
      "/api/auth/forgot-password": {
        post: {
          security: [],
          summary: "Request a password reset",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["email"],
                  properties: {
                    email: { type: "string", format: "email" }
                  }
                },
                example: {
                  email: "evelyn@example.com"
                }
              }
            }
          },
          responses: {
            "200": { description: "Password reset email requested" },
            "400": { description: "Validation failed" }
          }
        }
      },
      "/api/auth/reset-password": {
        post: {
          security: [],
          summary: "Reset password",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["token", "password"],
                  properties: {
                    token: { type: "string", minLength: 1 },
                    password: { type: "string", minLength: 8, maxLength: 128 }
                  }
                },
                example: {
                  token: "YOUR_PASSWORD_RESET_TOKEN",
                  password: "NewStrongPass123!"
                }
              }
            }
          },
          responses: {
            "200": { description: "Password reset successfully" },
            "400": { description: "Invalid or expired reset token" }
          }
        }
      },
      "/api/auth/me": {
        get: {
          summary: "Get current authenticated user",
          responses: {
            "200": { description: "User profile retrieved" },
            "401": { description: "Authentication required" }
          }
        }
      },
      "/api/organizations": {
        get: {
          summary: "List organizations",
          responses: {
            "200": { description: "Organizations retrieved" },
            "401": { description: "Authentication required" }
          }
        },
        post: {
          summary: "Create organization",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name"],
                  properties: {
                    name: { type: "string", minLength: 2, maxLength: 100 },
                    description: { type: "string", maxLength: 500 }
                  }
                },
                example: {
                  name: "WorkSphere Technologies",
                  description: "A collaborative project management organization"
                }
              }
            }
          },
          responses: {
            "201": { description: "Organization created" },
            "400": { description: "Validation failed" },
            "401": { description: "Authentication required" }
          }
        }
      },
      "/api/organizations/{id}/members": {
        get: {
          summary: "List organization members",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          responses: {
            "200": { description: "Organization members retrieved" },
            "401": { description: "Authentication required" },
            "404": { description: "Organization not found" }
          }
        }
      },
      "/api/organizations/{id}": {
        get: {
          summary: "Get organization",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          responses: {
            "200": { description: "Organization retrieved" },
            "401": { description: "Authentication required" },
            "404": { description: "Organization not found" }
          }
        },
        patch: {
          summary: "Update organization",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  minProperties: 1,
                  properties: {
                    name: { type: "string", minLength: 2, maxLength: 100 },
                    description: {
                      type: "string",
                      maxLength: 500,
                      nullable: true
                    }
                  }
                },
                example: {
                  name: "WorkSphere Global",
                  description: "Updated organization description"
                }
              }
            }
          },
          responses: {
            "200": { description: "Organization updated" },
            "400": { description: "Validation failed" },
            "401": { description: "Authentication required" }
          }
        },
        delete: {
          summary: "Delete organization",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          responses: {
            "200": { description: "Organization deleted" },
            "401": { description: "Authentication required" }
          }
        }
      },
      "/api/projects": {
        get: {
          summary: "List projects",
          parameters: [
            {
              name: "organizationId",
              in: "query",
              required: true,
              schema: { type: "string" }
            }
          ],
          responses: {
            "200": { description: "Projects retrieved" },
            "401": { description: "Authentication required" }
          }
        },
        post: {
          summary: "Create project",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["name", "organizationId"],
                  properties: {
                    name: { type: "string", minLength: 2, maxLength: 100 },
                    description: { type: "string", maxLength: 1000 },
                    status: {
                      type: "string",
                      enum: ["PLANNING", "ACTIVE", "ON_HOLD", "COMPLETED", "CANCELLED"]
                    },
                    startDate: { type: "string", format: "date-time" },
                    dueDate: { type: "string", format: "date-time" },
                    organizationId: { type: "string" }
                  }
                },
                example: {
                  name: "Website Redesign",
                  description: "Redesign the company website",
                  status: "PLANNING",
                  startDate: "2026-12-01T09:00:00.000Z",
                  dueDate: "2027-01-15T17:00:00.000Z",
                  organizationId: "YOUR_ORGANIZATION_ID"
                }
              }
            }
          },
          responses: {
            "201": { description: "Project created" },
            "400": { description: "Validation failed" },
            "401": { description: "Authentication required" }
          }
        }
      },
      "/api/projects/{id}": {
        get: {
          summary: "Get project",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          responses: {
            "200": { description: "Project retrieved" },
            "401": { description: "Authentication required" },
            "404": { description: "Project not found" }
          }
        },
        patch: {
          summary: "Update project",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  minProperties: 1,
                  properties: {
                    name: { type: "string", minLength: 2, maxLength: 100 },
                    description: {
                      type: "string",
                      maxLength: 1000,
                      nullable: true
                    },
                    status: {
                      type: "string",
                      enum: ["PLANNING", "ACTIVE", "ON_HOLD", "COMPLETED", "CANCELLED"]
                    },
                    startDate: {
                      type: "string",
                      format: "date-time",
                      nullable: true
                    },
                    dueDate: {
                      type: "string",
                      format: "date-time",
                      nullable: true
                    }
                  }
                },
                example: {
                  name: "Website Redesign Phase 2",
                  status: "ACTIVE"
                }
              }
            }
          },
          responses: {
            "200": { description: "Project updated" },
            "400": { description: "Validation failed" },
            "401": { description: "Authentication required" }
          }
        },
        delete: {
          summary: "Delete project",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          responses: {
            "200": { description: "Project deleted" },
            "401": { description: "Authentication required" }
          }
        }
      },
      "/api/tasks": {
        get: {
          summary: "List tasks",
          parameters: [
            {
              name: "organizationId",
              in: "query",
              required: true,
              schema: { type: "string" }
            },
            {
              name: "projectId",
              in: "query",
              schema: { type: "string" }
            },
            {
              name: "status",
              in: "query",
              schema: {
                type: "string",
                enum: ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE", "CANCELLED"]
              }
            },
            {
              name: "priority",
              in: "query",
              schema: {
                type: "string",
                enum: ["LOW", "MEDIUM", "HIGH", "URGENT"]
              }
            },
            {
              name: "search",
              in: "query",
              schema: { type: "string" }
            },
            {
              name: "page",
              in: "query",
              schema: { type: "integer", minimum: 1 }
            },
            {
              name: "limit",
              in: "query",
              schema: { type: "integer", minimum: 1 }
            }
          ],
          responses: {
            "200": { description: "Tasks retrieved" },
            "401": { description: "Authentication required" }
          }
        },
        post: {
          summary: "Create task",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["title", "organizationId", "projectId"],
                  properties: {
                    title: { type: "string", minLength: 2, maxLength: 200 },
                    description: { type: "string", maxLength: 2000 },
                    organizationId: { type: "string" },
                    projectId: { type: "string" },
                    status: {
                      type: "string",
                      enum: ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE", "CANCELLED"]
                    },
                    priority: {
                      type: "string",
                      enum: ["LOW", "MEDIUM", "HIGH", "URGENT"]
                    },
                    dueDate: { type: "string", format: "date-time" }
                  }
                },
                example: {
                  title: "Create project dashboard",
                  description: "Build the initial project dashboard",
                  organizationId: "YOUR_ORGANIZATION_ID",
                  projectId: "YOUR_PROJECT_ID",
                  status: "TODO",
                  priority: "HIGH",
                  dueDate: "2026-12-15T17:00:00.000Z"
                }
              }
            }
          },
          responses: {
            "201": { description: "Task created" },
            "400": { description: "Validation failed" },
            "401": { description: "Authentication required" }
          }
        }
      },
      "/api/tasks/{id}": {
        get: {
          summary: "Get task",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          responses: {
            "200": { description: "Task retrieved" },
            "401": { description: "Authentication required" },
            "404": { description: "Task not found" }
          }
        },
        patch: {
          summary: "Update task",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  minProperties: 1,
                  properties: {
                    title: { type: "string", minLength: 2, maxLength: 200 },
                    description: {
                      type: "string",
                      maxLength: 2000,
                      nullable: true
                    },
                    status: {
                      type: "string",
                      enum: ["TODO", "IN_PROGRESS", "IN_REVIEW", "DONE", "CANCELLED"]
                    },
                    priority: {
                      type: "string",
                      enum: ["LOW", "MEDIUM", "HIGH", "URGENT"]
                    },
                    dueDate: {
                      type: "string",
                      format: "date-time",
                      nullable: true
                    }
                  }
                },
                example: {
                  status: "IN_PROGRESS",
                  priority: "URGENT"
                }
              }
            }
          },
          responses: {
            "200": { description: "Task updated" },
            "400": { description: "Validation failed" },
            "401": { description: "Authentication required" }
          }
        },
        delete: {
          summary: "Delete task",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" }
            }
          ],
          responses: {
            "200": { description: "Task deleted" },
            "401": { description: "Authentication required" }
          }
        }
      }
    }
  },
  apis: []
};

module.exports = swaggerJsdoc(options);
