import axios from 'axios';

const baseURL = 'https://stg-tap4vendor.azurewebsites.net';
const endpoint = '/api/v1/Vendor/GetVendorsByFilter';

const fetchVendors = async (filterCriteria) => {
  // console.log(filterCriteria,"test my service")
  // objects getting from vendors.js 
  const { title = '', location = '', categories = [], vendorTypeIds = [], latitude = 0, longitude = 0, distance = 0 } = filterCriteria;
// request paylod point keys 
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
      pageNumber: 0,
      pageSize: 0
    });

    // success message to check response from api & duplicate remove in the array of vender product list 
    if (response.status === 200) {
      const uniqueVendors = Array.from(new Set(response?.data?.data?.map(vendor => vendor.id)))
        .map(id => response.data.data.find(vendor => vendor.id === id));
      return uniqueVendors;
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error fetching vendors:", error);
    return [];
  }
};

export default { fetchVendors };
