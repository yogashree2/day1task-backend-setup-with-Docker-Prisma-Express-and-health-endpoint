import "dotenv/config";

export default {
  schema: "./prisma/schema.prisma",
  datasource: {
    url: "postgresql://postgres:postgres@localhost:5432/postgres",
  },
};