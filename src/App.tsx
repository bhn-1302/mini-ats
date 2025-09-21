import { ThemeProvider } from "./contexts/ThemeContext";
import { Home } from "./pages/Home";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <ThemeProvider>
      <Home />
      <Toaster
        position="top-right"
        toastOptions={{
          // estilo padrão (todos os toasts)
          style: {
            borderRadius: "8px",
            padding: "12px",
            fontSize: "14px",
          },
          // toast de sucesso
          success: {
            style: {
              background: "#2563eb",
              color: "white",
            },
            iconTheme: {
              primary: "white",
              secondary: "#2563eb",
            },
          },
          // toast de erro
          error: {
            style: {
              background: "#dc2626",
              color: "white",
            },
            iconTheme: {
              primary: "white",
              secondary: "#dc2626",
            },
          },
          // aviso
          loading: {
            style: {
              background: "#facc15",
              color: "black",
            },
            iconTheme: {
              primary: "black",
              secondary: "#facc15",
            },
          },
        }}
      />
    </ThemeProvider>
  );
}

export default App;
