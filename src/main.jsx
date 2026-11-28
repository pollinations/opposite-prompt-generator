import { PolliProvider } from "@pollinations/sdk/react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "sonner";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PolliProvider appKey={import.meta.env.VITE_POLLINATIONS_APP_KEY} storage="sessionStorage" models={["openai/gpt-5.4-nano", "black-forest-labs/flux.1-schnell"]}>
        <App />
    </PolliProvider>
    <Toaster richColors position="top-right" />
  </StrictMode>
);
