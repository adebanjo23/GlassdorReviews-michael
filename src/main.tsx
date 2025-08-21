import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ConfigProvider } from "antd";
import { QueryProvider } from "./core";
import App from "./App.tsx";
import "./index.css";

// Ant Design theme configuration
const themeConfig = {
  token: {
    colorPrimary: "#3b82f6",
    colorLink: "#3b82f6",
    borderRadius: 8,
    fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
  },
  components: {
    Card: {
      borderRadius: 12,
    },
    Button: {
      borderRadius: 8,
    },
  },
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConfigProvider theme={themeConfig}>
      <QueryProvider>
        <App />
      </QueryProvider>
    </ConfigProvider>
  </StrictMode>
);
