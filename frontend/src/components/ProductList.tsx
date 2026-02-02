import React from 'react';
import { Product } from '../services/api';
import './ProductList.css';

interface ProductListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onEdit, onDelete }) => {
  if (products.length === 0) {
    return <div className="no-products">No products found. Add your first product!</div>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product._id} className="product-card">
          {product.imageUrl && (
            <img src={product.imageUrl} alt={product.name} className="product-image" />
          )}
          <div className="product-content">
            <h3>{product.name}</h3>
            {product.description && <p className="product-description">{product.description}</p>}
            <div className="product-details">
              <span className="product-price">${product.price.toFixed(2)}</span>
              <span className="product-stock">Stock: {product.stock}</span>
            </div>
            {product.category && <span className="product-category">{product.category}</span>}
            <div className="product-actions">
              <button onClick={() => onEdit(product)} className="btn btn-primary">
                Edit
              </button>
              <button onClick={() => onDelete(product._id!)} className="btn btn-danger">
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
