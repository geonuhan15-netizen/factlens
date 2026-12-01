import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { ErrorBoundary } from "./components/ErrorBoundary.tsx";
import "./index.css";

declare global {
  interface Window {
    __FACTLENS_MOUNTED__?: boolean;
  }
}

createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

window.__FACTLENS_MOUNTED__ = true;
