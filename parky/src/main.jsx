import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { LangProvider } from "./i18n/LangContext.jsx";
import App from "./App.jsx";
import "./styles/global.css";
import "./styles/responsive.css"; // لازم يفضل آخر import عشان يغلب باقي الـ CSS

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <LangProvider>
        <App />
      </LangProvider>
    </<BrowserRouter basename="/parky-garage-experience">>
  </React.StrictMode>
);
