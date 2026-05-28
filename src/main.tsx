import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ViewResults } from "./components/ViewResults";
import "./styles/global.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ViewResults />
  </StrictMode>,
);
