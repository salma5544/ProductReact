import React, { useState } from "react";

const ComponentCard = ({
  componentData,
  onComponentChange,
  onRemoveComponent,
  index,
}) => {
  const handleComponentChange = (e) => {
    const { name, value } = e.target;
    onComponentChange(index, {
      ...componentData,
      [name]: name === "quantity" ? Number(value) : value,
    });
  };

  const handleAddSubcomponent = () => {
   const newSub = {
  id: 0,
  name: "",
  material: "",
  customNotes: "",
  count: 1,
  totalQuantity: 0,          // we’ll compute just before POST
  detailSize: { length: 0, width: 0, thickness: 0 }
};

    onComponentChange(index, {
      ...componentData,
      subcomponents: [...componentData.subcomponents, newSub],
    });
  };

  const handleSubChange = (subIndex, field, value) => {
    const updatedSubs = componentData.subcomponents.map((sub, i) =>
      i === subIndex ? { ...sub, [field]: value } : sub
    );

    onComponentChange(index, {
      ...componentData,
      subcomponents: updatedSubs,
    });
  };

  const handleRemoveSub = (subIndex) => {
    const updatedSubs = componentData.subcomponents.filter(
      (_, i) => i !== subIndex
    );

    onComponentChange(index, {
      ...componentData,
      subcomponents: updatedSubs,
    });
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", marginTop: "1rem" }}>
      <h3>Component {index + 1}</h3>

      <div>
        <label>
          Name:{" "}
          <input
            type="text"
            name="name"
            value={componentData.name}
            onChange={handleComponentChange}
            required
          />
        </label>

        <label style={{ marginLeft: "1rem" }}>
          Quantity:{" "}
          <input
            type="number"
            name="quantity"
            value={componentData.quantity}
            onChange={handleComponentChange}
            min={1}
            required
          />
        </label>

        <button
          style={{ marginLeft: "1rem", color: "red" }}
          onClick={() => onRemoveComponent(index)}
        >
          Remove Component
        </button>
      </div>

      <h4>Subcomponents</h4>
      <table border="1" cellPadding="5" style={{ width: "100%", marginTop: "0.5rem" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Material</th>
            <th>Count</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {componentData.subcomponents.map((sub, subIndex) => (
            <tr key={sub.id}>
              <td>
                <input
                  value={sub.name}
                  onChange={(e) =>
                    handleSubChange(subIndex, "name", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  value={sub.material}
                  onChange={(e) =>
                    handleSubChange(subIndex, "material", e.target.value)
                  }
                />
              </td>
              <td>
                <input
                  type="number"
                  value={sub.count}
                  onChange={(e) =>
                    handleSubChange(subIndex, "count", Number(e.target.value))
                  }
                  min={1}
                />
              </td>
              <td>
  <input
    value={sub.customNotes}
    onChange={(e) =>
      handleSubChange(subIndex, "customNotes", e.target.value)
    }
/>
</td>
    <td>
    <input
        type="number"
        value={sub.detailSize.length}
        onChange={(e) =>
        handleSubChange(subIndex, "detailSize", {
            ...sub.detailSize,
            length: Number(e.target.value)
        })
        }
    />
    </td>
    <td>
    <input
        type="number"
        value={sub.detailSize.width}
        onChange={(e) =>
        handleSubChange(subIndex, "detailSize", {
            ...sub.detailSize,
            width: Number(e.target.value)
        })
        }
    />
    </td>
    <td>
    <input
        type="number"
        value={sub.detailSize.thickness}
        onChange={(e) =>
        handleSubChange(subIndex, "detailSize", {
            ...sub.detailSize,
            thickness: Number(e.target.value)
        })
        }
    />
    </td>
              <td>
                <button onClick={() => handleRemoveSub(subIndex)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

     <button type="button" onClick={handleAddSubcomponent}>Add Subcomponent</button>

    </div>
  );
};

export default ComponentCard;
