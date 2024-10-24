import React from 'react';
import { FaPen, FaTrash } from 'react-icons/fa';

const ProductList = () => {

  const productList = [
    {
      productType: 'Apples',
      varieties: 'Red, Green',
      availableMonths: [true, true, true, true, true, true, true, true, true, true, true, true],
      isCertifiedOrganic: true,
      additionalInfo: 'Fresh and delicious apples.',
    },
    {
      productType: 'Tomatoes',
      varieties: 'Cherry, Roma',
      availableMonths: [true, true, true, true, true, false, false, false, false, false, false, false],
      isCertifiedOrganic: false,
      additionalInfo: 'Best used in salads.',
    },
    {
      productType: 'Carrots',
      varieties: 'Nantes, Imperator',
      availableMonths: [true, true, true, true, true, false, false, false, false, false, false, false],
      isCertifiedOrganic: true,
      additionalInfo: '',
    },
  ];

  const getAvailabilityMonths = (months) => {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return monthNames.filter((_, index) => months[index]).join(', ') || 'None';
  };

  return (
    <div style={{ flex: 1, marginLeft: '20px' }}>
      {productList.length === 0 ? (
        <p>No products available.</p>
      ) : (
        productList.map((product, index) => (
          <div key={index} style={{
            border: '1px solid #ccc',
            borderRadius: '8px',
            padding: '20px',
            margin: '10px 0',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            width: '100%',
            position: 'relative' 
          }}>
            <h4>{product.productType}</h4>
            <p><strong>Varieties:</strong> {product.varieties}</p>
            <p><strong>Availability:</strong> {getAvailabilityMonths(product.availableMonths)}</p>
            <p><strong>Is Organic:</strong> {product.isCertifiedOrganic ? 'Yes' : 'No'}</p>
            <p><strong>Notes:</strong> {product.additionalInfo || 'N/A'}</p>
            <div style={{
              position: 'absolute', 
              right: '20px',
              top: '20px',
              display: 'flex',
              gap: '10px' 
            }}>
              <button onClick={() => console.log('Edit product:', index)} style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'blue'
              }}>
                <FaPen />
              </button>
              <button onClick={() => console.log('Delete product:', index)} style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'red'
              }}>
                <FaTrash />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ProductList;
