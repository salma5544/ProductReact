import React from "react";
import ComponentCard from "./ComponentCard"; // adjust path as needed


const ProductForm = ({ formData, onChange, onSubmit, isEditMode }) => {
  return (
    <form onSubmit={onSubmit} style={{ padding: "1rem" }}>
      <h2>{isEditMode ? "Edit Product" : "Add New Product"}</h2>

      <div style={{ marginBottom: "1rem" }}>
        <label>
          Name:{" "}
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={onChange}
            required
            style={{ width: "300px" }}
          />
        </label>
      </div>

      <div style={{ marginBottom: "1rem" }}>
        <label>
          Price:{" "}
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={onChange}
            required
            min={0}
            style={{ width: "150px" }}
          />
        </label>
      </div>
<h3>Components</h3>

{formData.components.map((component, index) => (
  <ComponentCard
    key={index}
    index={index}
    componentData={component}
    onComponentChange={(i, newComponent) => {
      const updated = [...formData.components];
      updated[i] = newComponent;
      onChange({ target: { name: "components", value: updated } });
    }}
    onRemoveComponent={(i) => {
      const updated = formData.components.filter((_, idx) => idx !== i);
      onChange({ target: { name: "components", value: updated } });
    }}
  />
))}

<button
  type="button"
  onClick={() =>
    onChange({
      target: {
        name: "components",
        value: [
          ...formData.components,
          { name: "", quantity: 1, subcomponents: [] },
        ],
      },
    })
  }
>
  + Add Component
</button>

      <button type="submit">
        {isEditMode ? "Update Product" : "Create Product"}
      </button>
    </form>
  );
};

export default ProductForm;
