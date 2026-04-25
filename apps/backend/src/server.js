import { createApp } from "./app.js";
import { initializeDatabase } from "./db/connection.js";

const port = process.env.PORT || 3001;

initializeDatabase();

const app = createApp();

app.listen(port, () => {
  console.log(`ML-OPS backend running on http://localhost:${port}`);
});
