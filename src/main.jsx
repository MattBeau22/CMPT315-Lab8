import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./App.css";

// TODO 2:
// Mount the React app using createRoot syntax.
// Example:
// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );
//DONE

ReactDOM.createRoot(document.getElementById("root")).render(
  // StrictMode checks more things for development phase
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
