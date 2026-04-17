import React from "react";
import useBilling from "../hooks/useBilling";
import { getProductImage } from "../utils/productImage";

function ProductsPage() {
  const {
    products,
    editingProductId,
    editProductName,
    setEditProductName,
    editProductSize,
    setEditProductSize,
    editProductPrice,
    setEditProductPrice,
    startEditProduct,
    updateProduct,
    cancelEditProduct,
  } = useBilling();

  return (
    <div className="container-fluid">
      <h2 className="page-title mb-4">Products</h2>

      <div className="row g-4">
        {products.map((product) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={product.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={product.image || getProductImage(product.name)}
                className="card-img-top"
                alt={product.name}
                style={{ height: "200px", objectFit: "cover" }}
                onError={(e) => {
                  e.target.src = "https://unsplash.com/s/photos/soft-drink";
                }}
              />

              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.name}</h5>
                <p className="mb-1">
                  <strong>Size:</strong> {product.size}
                </p>
                <p className="mb-3">
                  <strong>Price:</strong> ₹{product.price}
                </p>

                <div className="mt-auto">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => startEditProduct(product)}
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingProductId && (
        <div className="card shadow-sm mt-4">
          <div className="card-body">
            <h5 className="card-title">Edit Product</h5>

            <div className="mb-3">
              <label className="form-label">Product Name</label>
              <input
                type="text"
                className="form-control"
                value={editProductName}
                onChange={(e) => setEditProductName(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Size</label>
              <input
                type="text"
                className="form-control"
                value={editProductSize}
                onChange={(e) => setEditProductSize(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Price</label>
              <input
                type="number"
                className="form-control"
                value={editProductPrice}
                onChange={(e) => setEditProductPrice(e.target.value)}
              />
            </div>

            <button className="btn btn-success me-2" onClick={updateProduct}>
              Update Product
            </button>
            <button className="btn btn-secondary" onClick={cancelEditProduct}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductsPage;
