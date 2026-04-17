import React from "react";

function ProductManager({
  products,
  selectedId,
  setSelectedId,
  quantity,
  setQuantity,
  addToCart,
}) {
  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <h5 className="card-title">Add Product to Cart</h5>

        <div className="mb-3">
          <label className="form-label">Select Product</label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="form-select"
          >
            <option value="">Choose product</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} - {product.size} - ₹{product.price}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Quantity</label>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="form-control"
          />
        </div>

        <button onClick={addToCart} className="btn btn-primary">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductManager;
