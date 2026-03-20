// import { Container } from "@chakra-ui/react";
// import Header from "./components/Header";

// function App() {
//   return (
//     <Container maxW="100%" px={0}>
//       <Header cartCount={1} />
//     </Container>
//   );
// }

import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:product_id" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
