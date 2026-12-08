import { PolliProvider } from "@pollinations/sdk/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { OPPOSITE_PROMPT_MODELS } from "./oppositePrompt.js";
import { Toaster } from "sonner";

const appKey =
    import.meta.env.VITE_POLLINATIONS_APP_KEY ??
    (window.location.origin + window.location.pathname === "https://opposite-prompt-generator.pollinations.app/"
        ? "pk_T26XqlGreJ8OnDDb"
        : undefined);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PolliProvider appKey={appKey} storage="sessionStorage" models={OPPOSITE_PROMPT_MODELS}>
        <App />
    </PolliProvider>
    <Toaster richColors position="top-right" />
  </StrictMode>
);
