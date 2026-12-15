import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "@/app/app";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

createRoot(document.querySelector("#root")!).render(
  <StrictMode>
    <TooltipProvider>
      <App />
      <Toaster closeButton position="top-center" />
    </TooltipProvider>
  </StrictMode>,
);
