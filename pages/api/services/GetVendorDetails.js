
import axios from 'axios';

const baseURL = 'https://stg-tap4vendor.azurewebsites.net';
const vendorEndpoint = '/api/v1/Vendor/GetVendorsProfileById';
const filterEndpoint = '/api/v1/Product/GetProductsByFilter';

// get api to get all the detail from the vendor and product 
export const getVendorDetails = async (vendorId) => {
  try {
    const response = await axios.get(`${baseURL}${vendorEndpoint}?vendorId=${vendorId}`);
    return response.data.data;
  } catch (error) {
    console.error("Failed to fetch vendor details", error);
    throw error;
  }
};
// post api to make filter product list by types on vendor details 
export const getFilteredProducts = async (categoryIds, vendorId) => {
  try {
    const response = await axios.post(`${baseURL}${filterEndpoint}`, {
      productName: "",  
      category: categoryIds,
      vendorId: [vendorId],
      state: "",  
      city: "", 
      isOrganic: true,  
      isNew: true,  
      pageNumber: 0,  
      pageSize: 10  
    });
    return response.data.data;
  } catch (error) {
    console.error("Failed to fetch filtered products", error);
    throw error;
  }
};
