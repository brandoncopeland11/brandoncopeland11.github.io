import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { initPageTransitions } from "./pageTransitions.js";

export const mountPage = (page) => {
  createRoot(document.getElementById("root")).render(<StrictMode>{page}</StrictMode>);
  initPageTransitions();
};
