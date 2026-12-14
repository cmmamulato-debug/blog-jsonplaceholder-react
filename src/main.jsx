import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { PostsProvider } from "./context/PostsContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";
import "./index.css";

// Punto de entrada: Router -> Toasts -> Estado global de publicaciones -> App
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <PostsProvider>
          <App />
        </PostsProvider>
      </ToastProvider>
    </BrowserRouter>
  </React.StrictMode>
);
