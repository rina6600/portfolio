import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";


// GitHub Pagesの深いURL(/works/01など)対応。404.htmlが保存したパスを
// 描画前に元に戻し、ルーターが正しいページを表示できるようにする
const spaPath = sessionStorage.getItem("spa-path");
if (spaPath) {
  sessionStorage.removeItem("spa-path");
  history.replaceState(null, "", spaPath);
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
