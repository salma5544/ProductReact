import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getProductById,
  createProduct,
  updateProduct,
} from "../../services/productService";
import ProductForm from "../../components/products/ProductForm";

const ProductFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
  id: 0,
  name: "",
  price: 0,
  components: [],
});


  useEffect(() => {
    if (isEditMode) {
      getProductById(id).then((data) => {
        setFormData({
          id: data.id,
          name: data.name,
          price: data.price,
        });
      });
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditMode) {
        await updateProduct(formData.id, formData);
      } else {
        await createProduct(formData);
      }
      navigate("/products");
    } catch (error) {
      alert("Failed to save product. See console for details.");
      console.error(error);
    }
  };

  return (
    <ProductForm
      formData={formData}
      onChange={handleChange}
      onSubmit={handleSubmit}
      isEditMode={isEditMode}
    />
  );
};

export default ProductFormPage;
