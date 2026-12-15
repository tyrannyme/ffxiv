import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { Workspace } from "@/app/workspace";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

createRoot(document.querySelector("#root")!).render(
  <StrictMode>
    <TooltipProvider>
      <Workspace />
      <Toaster closeButton position="top-center" />
    </TooltipProvider>
  </StrictMode>,
);
