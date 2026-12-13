import { createRoot } from "react-dom/client";
import "../index.css";
import "./ai-office/ai-office.css";
import AdminGate from "./AdminGate";

// Entry for the admin area (client/admin.html). It shares nothing with the public site
// beyond the Tailwind styles: no analytics, no chat widget, no cookie banner.
// Everything sits behind AdminGate (Supabase login).

createRoot(document.getElementById("root")!).render(<AdminGate />);
