import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./App.css";

// 브라우저 확장 프로그램 관련 에러 필터링 (선택 사항)
window.addEventListener("error", (event) => {
  if (
    event.message?.includes("Extension context invalidated") ||
    event.message?.includes("polyfill.js")
  ) {
    event.preventDefault();
    return false;
  }
});

window.addEventListener("unhandledrejection", (event) => {
  if (
    event.reason?.message?.includes("Extension context invalidated") ||
    event.reason?.message?.includes("polyfill.js")
  ) {
    event.preventDefault();
    return false;
  }
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
