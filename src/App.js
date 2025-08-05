import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductListPage from "./pages/Products/ProductListPage";
import ProductFormPage from "./pages/Products/ProductFormPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/products/add" element={<ProductFormPage mode="add" />} />
        <Route
          path="/products/edit/:id"
          element={<ProductFormPage mode="edit" />}
        />
        <Route path="*" element={<div>404 - Page not found</div>} />
      </Routes>
    </Router>
  );
}

export default App;
