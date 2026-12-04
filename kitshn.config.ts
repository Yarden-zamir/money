import { defineApp } from "kitshn";

// kitshn v3: a Compose app on a machine labelled "docker". The app has its own GitHub login, so its address
// stays open like before.
export default defineApp({
  compose: { file: "compose.yml", hostname: "money.yarden-zamir.com", runsOn: ["docker"] },
  public: true,
  previews: { hostname: "money-pr-{pr}.yarden-zamir.com", public: true },
});
