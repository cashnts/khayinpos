import { lazy, Suspense } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LangProvider } from "./components/khayin/i18n";
import Home from "./pages/Home";

// The 404 page is only needed for unknown paths — load it on demand
// instead of in the entry bundle. No router/toaster/tooltip provider:
// this is a single-page site with anchor navigation.
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  const path = window.location.pathname.replace(/\/$/, "") || "/";
  const is404 = path !== "/" && path !== "/index.html";

  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light" switchable>
        <LangProvider>
          {is404 ? (
            <Suspense fallback={null}>
              <NotFound />
            </Suspense>
          ) : (
            <Home />
          )}
        </LangProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
