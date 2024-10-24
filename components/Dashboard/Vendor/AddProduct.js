import React, { useState } from 'react';
import { FaPen, FaTrash } from 'react-icons/fa';

const ProductForm = () => {
  const [formData, setFormData] = useState({
    productType: '',
    productCategory: 'N/A',
    varieties: '',
    availableMonths: Array(12).fill(false),
    additionalInfo: '',
    images: null,
    isCertifiedOrganic: false,
  });

  const [productList, setProductList] = useState([]);
  const [showProductList, setShowProductList] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const productTypes = [
    'Apples',
    'Oranges',
    'Carrots',
    'Potatoes',
    'Tomatoes',
    'Lettuce',
    'Broccoli',
    'Kiwis',
    'Grapes',
    'Peppers',
  ];

  const filteredProductTypes = productTypes.filter(type =>
    type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData((prevData) => ({
        ...prevData,
        [name]: checked,
      }));
    } else if (type === 'file') {
      setFormData((prevData) => ({
        ...prevData,
        images: e.target.files,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const handleMonthChange = (index) => {
    const updatedMonths = [...formData.availableMonths];
    updatedMonths[index] = !updatedMonths[index];
    setFormData((prevData) => ({
      ...prevData,
      availableMonths: updatedMonths,
    }));
  };

  const handleAllMonthsChange = () => {
    const allChecked = formData.availableMonths.every(Boolean);
    const updatedMonths = Array(12).fill(!allChecked);
    setFormData((prevData) => ({
      ...prevData,
      availableMonths: updatedMonths,
    }));
  };

  const handleAddOrUpdateProduct = () => {
    if (editingIndex !== null) {
      setProductList((prevList) => {
        const updatedList = [...prevList];
        updatedList[editingIndex] = formData;
        return updatedList;
      });
      setEditingIndex(null);
    } else {
      setProductList((prevList) => [...prevList, formData]);
      setShowProductList(true);
    }

    resetForm();
  };

  const handleDeleteProduct = (index) => {
    setProductList((prevList) => prevList.filter((_, i) => i !== index));
    if (productList.length === 1) {
      setShowProductList(false);
    }
  };

  const handleEditProduct = (index) => {
    setEditingIndex(index);
    setFormData(productList[index]);
  };

  const resetForm = () => {
    setFormData({
      productType: '',
      productCategory: 'N/A',
      varieties: '',
      availableMonths: Array(12).fill(false),
      additionalInfo: '',
      images: null,
      isCertifiedOrganic: false,
    });
    setSearchQuery('');
    setDropdownOpen(false);
  };

  const handleSubmitAllProducts = (e) => {
    e.preventDefault();
    console.log('Submitting products:', productList);
  };

  const getAvailabilityMonths = (months) => {
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return monthNames.filter((_, index) => months[index]).join(', ') || 'None';
  };

  return (
    <div style={{ display: 'flex' }}>
      <div style={{ flex: 1 }}>
        <h3 style={{ textAlign: 'center' }}>Add a Product</h3>
        <form onSubmit={(e) => { e.preventDefault(); handleAddOrUpdateProduct(); }} className="product-form-addition">
          <div className="form-group">
            <label><p>Type In or Choose Specific Product From Drop Down:</p></label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={formData.productType}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className='form-control'
                placeholder="Select a product type"
                readOnly
                style={{ width: '100%' }}
              />
              {dropdownOpen && (
                <div className="dropdown-list" style={{ border: '1px solid #ccc', maxHeight: '150px', overflowY: 'auto', position: 'absolute', zIndex: 1000, width: '100%' }}>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    style={{ width: '100%', boxSizing: 'border-box', padding: '5px' }}
                  />
                  {filteredProductTypes.map((type, index) => (
                    <div key={index} onClick={() => {
                      setFormData((prev) => ({ ...prev, productType: type }));
                      setSearchQuery(''); 
                      setDropdownOpen(false);
                    }} style={{ padding: '5px', cursor: 'pointer', background: '#fff' }}>
                      {type}
                    </div>
                  ))}
                  {filteredProductTypes.length === 0 && (
                    <div style={{ padding: '5px', color: '#999' }}>No products found</div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label><p>Product Category:</p></label>
            <input
              type="text"
              name="productCategory"
              className='form-control'
              value={formData.productCategory}
              readOnly
              style={{ width: '100%' }}
            />
          </div>

          <div className="form-group">
            <label><p>How many varieties of this product do you sell:</p></label>
            <input
              type="number"
              name="varieties"
              className='form-control'
              min={0}
              value={formData.varieties}
              onChange={handleChange}
              required
              style={{ width: '100%' }}
            />
          </div>

          <div className="form-group">
            <label><p>Please check the months that this product is available:</p></label>
            <div className="all-checkbox">
              <input
                type="checkbox"
                checked={formData.availableMonths.every(Boolean)}
                onChange={handleAllMonthsChange}
              />
              <label>All</label>
            </div>
            <div className="month-checkboxes">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, index) => (
                <div key={index}>
                  <input
                    type="checkbox"
                    checked={formData.availableMonths[index]}
                    onChange={() => handleMonthChange(index)}
                  />
                  <label>{month}</label>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label><p>Any additional information about this product? (Optional)</p></label>
            <textarea
              name="additionalInfo"
              value={formData.additionalInfo}
              className='form-control'
              onChange={handleChange}
              rows="4"
              style={{ width: '100%' }}
            />
          </div>

          <div className="form-group">
            <label><p>Upload Images (Optional)</p></label>
            <input
              type="file"
              name="images"
              multiple
              onChange={handleChange}
              style={{ width: '100%' }}
            />
          </div>

          <div style={{ marginTop: '20px', display: 'flex'}}>
            <input
              type="checkbox"
              name="isCertifiedOrganic"
              checked={formData.isCertifiedOrganic}
              onChange={handleChange}
            />
            <span style={{ marginLeft: '10px' }}>
              <label><p>This product is certified organic (Optional)</p></label>
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
            <button type="button" className="default-btn" onClick={handleAddOrUpdateProduct}>
              {editingIndex !== null ? 'Update' : 'Add More Products'}
            </button>
            <button type="submit" className="default-btn" onClick={handleSubmitAllProducts}>
              Submit
            </button>
          </div>
        </form>
      </div>

      <div style={{ flex: 1, marginLeft: '20px' }}>
        {showProductList && (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th>Product Type</th>
                <th>Varieties</th>
                <th>Availability</th>
                <th>Is Organic</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {productList.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center' }}>No products added yet.</td>
                </tr>
              ) : (
                productList.map((product, index) => (
                  <tr key={index}>
                    <td>{product.productType}</td>
                    <td>{product.varieties}</td>
                    <td>{getAvailabilityMonths(product.availableMonths)}</td>
                    <td>{product.isCertifiedOrganic ? 'Yes' : 'No'}</td>
                    <td>{product.additionalInfo || 'N/A'}</td>
                    <td>
                      <button style={{ border: 'none', background: 'none', cursor: 'pointer' }} onClick={() => handleEditProduct(index)}>
                        <FaPen color="blue" />
                      </button>
                      <button onClick={() => handleDeleteProduct(index)} style={{ marginLeft: '10px', border: 'none', background: 'none', cursor: 'pointer' }}>
                        <FaTrash color="red" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ProductForm;
