import React from "react";
import ReactDOM from "react-dom/client";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { CartProvider } from "./context/CartContext";
import App from "./App";
import Header from "./components/Header";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ChakraProvider value={defaultSystem}>
      <CartProvider>
        <Header />
        <App />
      </CartProvider>
    </ChakraProvider>
  </React.StrictMode>,
);
