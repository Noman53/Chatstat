import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
// Stylesheet order matches the reference/artifact: Swiper first, then
// Tailwind utilities, then the custom animation/font CSS.
import "./styles/swiper-bundle.min.css";
import "./styles/tailwind.css";
import "./styles/animations.css";

document.documentElement.className += " w-mod-js";
if ("ontouchstart" in window) document.documentElement.className += " w-mod-touch";

createRoot(document.getElementById("app")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
