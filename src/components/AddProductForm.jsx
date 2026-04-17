import React from "react";

function AddProductForm({
  newProductName,
  setNewProductName,
  newProductSize,
  setNewProductSize,
  newProductPrice,
  setNewProductPrice,
  addNewProduct,
}) {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title">Add New Product</h5>

        <div className="mb-3">
          <label className="form-label">Product Name</label>
          <input
            type="text"
            value={newProductName}
            onChange={(e) => setNewProductName(e.target.value)}
            placeholder="Enter product name"
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Size</label>
          <input
            type="text"
            value={newProductSize}
            onChange={(e) => setNewProductSize(e.target.value)}
            placeholder="Enter size"
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Price</label>
          <input
            type="number"
            value={newProductPrice}
            onChange={(e) => setNewProductPrice(e.target.value)}
            placeholder="Enter price"
            className="form-control"
          />
        </div>

        <button onClick={addNewProduct} className="btn btn-success">
          Add Product
        </button>
      </div>
    </div>
  );
}

export default AddProductForm;
