// Solo se usa al compilar: scripts/prerender.mjs renderiza la portada a HTML para que
// los rastreadores que no ejecutan JavaScript lean el contenido completo.
import { renderToString } from "react-dom/server";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { StaticRouter } from "react-router-dom";

import "./index.css";
import LandingPage from "./pages/LandingPage";
import { theme } from "./theme";

export function render() {
  return renderToString(
    <StaticRouter location="/">
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <LandingPage hasSession={false} />
      </ThemeProvider>
    </StaticRouter>,
  );
}
