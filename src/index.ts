import { runRPA } from "./flows/rpa-task";

runRPA().catch((err) => {
  console.error("Critical Error:", err);
  process.exit(1);
});
