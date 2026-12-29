import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// Static marketing site — no API client needed. The previous tRPC +
// React Query wiring (plus the unauthenticated redirect) was starter
// boilerplate that no page in this app uses, so it is kept out of the
// entry bundle entirely. Server files are untouched.
createRoot(document.getElementById("root")!).render(<App />);
