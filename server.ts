import app from "./index.ts";

const port = Number(Bun.env.PORT || "3000");

Bun.serve({
  port,
  fetch: (request) => app.fetch(request),
});
