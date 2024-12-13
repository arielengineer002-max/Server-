import axios from 'axios';

const baseURL = 'https://stg-tap4vendor.azurewebsites.net';
const endpoint = '/api/v1/Vendor/GetVendorsByFilter';

const fetchVendors = async (filterCriteria, currentPage, pageSize) => {
  const { 
    title = '', 
    location = '', 
    categories = [], 
    vendorTypeIds = [], 
    latitude = 0, 
    longitude = 0, 
    distance = 0 
  } = filterCriteria;

  try {
    const response = await axios.post(`${baseURL}${endpoint}`, {
      searchKeyword: title || null,
      category: categories,
      state: "",
      city: location,
      distance: parseInt(distance, 10),
      latitude,
      longitude,
      vendorTypes: vendorTypeIds,
      pageNumber: currentPage,
      pageSize: pageSize
    });

    if (response.status === 200) {
      const uniqueVendors = Array.from(new Set(response?.data?.data?.map(vendor => vendor.id)))
        .map(id => response.data.data.find(vendor => vendor.id === id));
      
      return {
        data: uniqueVendors,
        totalCount: response.data.totalCount,
        success: true
      };
    }
    
    return {
      data: [],
      totalCount: 0,
      success: false
    };
  } catch (error) {
    console.error("Error fetching vendors:", error);
    return {
      data: [],
      totalCount: 0,
      success: false,
      error: error.message
    };
  }
};

export default { fetchVendors };