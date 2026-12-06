import { defineApp } from "kitshn";

// kitshn v3: a Compose app on a machine labelled "docker". The app has its own GitHub login, so its address
// stays open like before: the card and its previews sit in the Everyone Room of the kitshn map.
export default defineApp({
  compose: { file: "compose.yml", hostname: "money.yarden-zamir.com", runsOn: ["docker"] },
  previews: { hostname: "money-pr-{pr}.yarden-zamir.com", room: "circle:everyone" },
});
