import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "BruCe Decodificador API",
      version: "1.0.0",
      description:
        "API para codificação e decodificação com múltiplos dialetos",
      contact: {
        name: "BruceWerk",
        url: "https://github.com/brucewerk",
      },
    },
    servers: [
      {
        url:
          process.env.NODE_ENV === "production"
            ? "https://bruce-decodificador-backend.vercel.app/api/v1"
            : "http://localhost:3333/api/v1",
        description:
          process.env.NODE_ENV === "production"
            ? "Produção"
            : "Desenvolvimento",
      },
    ],
    components: {
      schemas: {
        HistoryItem: {
          type: "object",
          properties: {
            _id: { type: "string" },
            dialect: {
              type: "string",
              enum: ["vog", "num", "base64", "rot13", "morse"],
            },
            mode: { type: "string", enum: ["encode", "decode"] },
            input: { type: "string" },
            output: { type: "string" },
            title: { type: "string" },
            tags: { type: "array", items: { type: "string" } },
            favorite: { type: "boolean" },
            pinned: { type: "boolean" },
            createdAt: { type: "string", format: "date-time" },
          },
        },
        CreateHistoryDTO: {
          type: "object",
          required: ["dialect", "mode", "input", "output"],
          properties: {
            dialect: {
              type: "string",
              enum: ["vog", "num", "base64", "rot13", "morse"],
            },
            mode: { type: "string", enum: ["encode", "decode"] },
            input: { type: "string" },
            output: { type: "string" },
            title: { type: "string" },
            tags: { type: "array", items: { type: "string" } },
          },
        },
        PaginatedResponse: {
          type: "object",
          properties: {
            items: {
              type: "array",
              items: { $ref: "#/components/schemas/HistoryItem" },
            },
            total: { type: "number" },
            page: { type: "number" },
            limit: { type: "number" },
            totalPages: { type: "number" },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.ts", "./src/controllers/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(options);
