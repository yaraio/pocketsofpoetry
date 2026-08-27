import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Apply seasonal class based on current month
const month = new Date().getMonth();
const season = month >= 2 && month <= 4 ? "spring"
  : month >= 5 && month <= 7 ? "summer"
  : month >= 8 && month <= 10 ? "autumn"
  : "winter";
document.body.classList.add(`season-${season}`);

createRoot(document.getElementById("root")!).render(<App />);
