import { app } from "./app.js";
import { config } from "./config.js";

app.listen(config.port, () => {
  console.log(`AI Flagship API running on port ${config.port}`);
});
