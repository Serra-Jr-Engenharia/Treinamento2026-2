import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import SerraMembros from "./SerraMembros.tsx";
import Filmes from "./Filmes.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index element={<SerraMembros />} />
        <Route path="filmes" element={<Filmes />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
