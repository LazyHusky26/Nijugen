// Bun loads .env automatically; this is the one place we read it
export const env = {
  port: Number(process.env.PORT) || 3001,
  isProd: process.env.NODE_ENV === "production",
};
