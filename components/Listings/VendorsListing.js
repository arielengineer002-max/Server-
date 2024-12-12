import React, { useState, useContext, useEffect, useRef } from "react";
import Link from "next/link";
import Sidebar from "./Sidebar";
import { faComment, faHeart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Tap4VendorContext } from "../../contexts";
import ChatModal from "../Common/ChatModal";
import toast from "react-hot-toast";
import { Roles } from "../../utils/allowedRoles";
import vendorService from "../../pages/api/services/vendorListingServices";
import { CircularProgress, Box } from '@mui/material';
import Loader from "../Shared/Loader";

const VendorsListing = ({ filterCriteria, onFilterChange }) => {
  // filterCritaria holds all the values as object key  that are getting from onFilterChange function 
  const vendorRefs = useRef({});
  const [vendorsData, setVendorsData] = useState([]);
  const [totalVendors, setTotalVendors] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(9);
  const { title = '', location = '', category = [], vendorTypes = [], latitude = 0, longitude = 0, distance = 0 } = filterCriteria ? { ...filterCriteria, distance: parseInt(filterCriteria.distance, 10) } : {};
  const [filterCriteriaa, setFilterCriteriaa] = useState(filterCriteria?.vendorTypeIds || []);
  const [sortOption, setSortOption] = useState('Default');
  const [favoriteVendors, setFavoriteVendors] = useState({});
  const [loading, setLoading] = useState(true); // Loader state initialization

  const { isChatOpen, setIsChatOpen, openChat, isAuthorizedCookie, closeChat, userRole, selectedVendorId, setSelectedVendorId, updateCallBackUrl } = useContext(Tap4VendorContext);

  // this function extract all the response from the services and take object keys on the filterCriteria state
  const fetchVendors = async () => {
    setLoading(true); // Start loading
    const vendors = await vendorService.fetchVendors(filterCriteria);
    setVendorsData(vendors);
    setTotalVendors(vendors.length);
    setLoading(false); // End loading
  };

  useEffect(() => {
    fetchVendors();
  }, [currentPage, filterCriteria]);

  const toggleFavorite = (vendorId) => {
    setFavoriteVendors((prev) => {
      const isFavorite = prev[vendorId];
      if (!isFavorite) {
        toast.success("Added to favorites");
      } else {
        toast.error("Removed from favorites");
      }
      return { ...prev, [vendorId]: !isFavorite };
    });
  };

  const handleChatOpen = (vendorId) => {
    setSelectedVendorId(vendorId);
    openChat();
  };

  const sortedVendors = () => {
     // Get vendors data or an empty array if vendorsData is not defined
    const vendorsToSort = vendorsData || [];
    // Check the sort option and sort the vendors accordingly
    if (sortOption === 'a-z') {
      return [...vendorsToSort].sort((a, b) => a.company.localeCompare(b.company));
    } else if (sortOption === 'z-a') {
      return [...vendorsToSort].sort((a, b) => b.company.localeCompare(a.company));
    } else if (sortOption === 'rating') {
      return [...vendorsToSort].sort((a, b) => b.rating - a.rating);
    } else if (sortOption === 'location') {
      return [...vendorsToSort].sort((a, b) => a.city.localeCompare(b.city));
    }
    return vendorsToSort;
  };

  const displayedVendors = sortedVendors().slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  return (
    <>

      {isChatOpen ? <ChatModal /> : ""}
      <div className="listings-area ptb-100">
        <div className="container">
          <div className="row">
            <div className="col-lg-2 col-md-8">
              <Sidebar onFilterChange={onFilterChange} />
            </div>
            <div className="col-lg-10 col-md-12">
              <div className="listings-grid-sorting row align-items-center">
                <div className="col-lg-5 col-md-6 result-count">
                  <p>
                    {displayedVendors.length > 0 ? (
                      <>We found <span className="count">{displayedVendors.length}</span> listings available for you</>
                    ) : (
                      <>No listings available for you</>
                    )}
                  </p>
                </div>
                <div className="col-lg-7 col-md-6 ordering">
                  <div className="d-flex justify-content-end align-items-center">
                    <label className="mr-2">Sort By:</label>
                    <div className="select-box">
                      <select className="blog-select" value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                        <option value="Default">Default</option>
                        <option value="a-z">A-Z</option>
                        <option value="z-a">Z-A</option>
                        <option value="rating">Rating</option>
                        <option value="location">Location</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Loader display */}
              {loading ? (
                <Loader />
              ) : (
                <div className="row">
                  {displayedVendors.map((vendor) => (
                    <div className="col-lg-4 col-md-4" key={vendor.id} ref={el => vendorRefs.current[vendor.id] = el}>
                      <div className="single-listings-item list-single-display">
                        <div className="row m-0">
                          <div className="col-lg-12 p-0">
                            <div className="listings-image">
                              <img src={vendor.photo} alt={vendor.company} />
                              <span className="status" style={{ backgroundColor: vendor.available ? 'green' : 'red' }}>
                                {vendor.available ? 'Available' : 'Not Available'}
                              </span>
                            </div>
                          </div>
                          <div className="col-lg-12 p-0">
                            <div className="listings-content">
                              <div className="d-flex align-items-center justify-content-between mb-2">
                                <h3 className="m-0">{vendor.company}</h3>
                                <div className="d-flex align-items-center justify-content-between">
                                  {isAuthorizedCookie && userRole === Roles.Manager ? (
                                    <span className="addTo-favourites-container ms-1" onClick={() => toggleFavorite(vendor.id)}>
                                      <FontAwesomeIcon
                                        icon={faHeart}
                                        className="addTo-favorites"
                                        style={{ color: favoriteVendors[vendor.id] ? "red" : "inherit" }}
                                      />
                                    </span>
                                  ) : (<span></span>)}
                                  <span className="chat-container ms-1 d-flex" onClick={() => handleChatOpen(vendor.id)}>
                                    <FontAwesomeIcon icon={faComment} className="chat" />
                                  </span>
                                </div>
                              </div>

                              <p className="vendor_name">{vendor.firstName} {vendor.lastName}</p>
                              <p>{vendor.description}</p>
                              <div className="d-flex align-items-center justify-content-between mt-1">
                                <div className="rating">
                                  {[...Array(5)].map((_, index) => {
                                    if (index < vendor.rating) {
                                      return <i key={index} className="bx bxs-star filled"></i>;
                                    } else if (index < Math.floor(vendor.rating) + 0.5) {
                                      return <i key={index} className="bx bx-star-half filled"></i>;
                                    } else {
                                      return <i key={index} className="bx bxs-star"></i>;
                                    }
                                  })}
                                  <span className="ms-2" style={{ color: 'gray', fontSize: 'small', fontWeight: 'bold' }}>({vendor.review})</span>

                                </div>

                              </div>
                              <div className="product_category">
                                <i title="Category" className="fa-solid fa-list"></i>
                                <span className="d-flex flex-wrap">
                                  {vendor.category.map((category, index) => (
                                    <span key={index} className="category-item">{category.name}</span>
                                  ))}
                                </span>
                              </div>

                              <ul className="listings-meta list-unstyled d-flex flex-wrap">
                                <li className="d-flex align-items-center mb-1">
                                  <i className="flaticon-furniture-and-household"></i>
                                  <span className="ms-2">{vendor.vendorType}</span>
                                  <i className="flaticon-pin ms-3"></i>
                                  <span className="ms-1">{vendor.city}, {vendor.country}</span>
                                </li>
                              </ul>
                            </div>
                            <div className="d-flex justify-content-center" style={{ marginTop: '10px' }}>
                              <Link href={{ pathname: '/vendorDetails', query: { id: vendor.id } }} className="default-btn" onClick={() => updateCallBackUrl(window.location.href)}>
                                View Details
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              <div className="col-lg-12 col-md-12">
                <div className="pagination-area text-center">
                  <button
                    className="prev page-numbers"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    <i className="bx bx-chevrons-left"></i>
                  </button>
                  {/* Remove the current page from the dynamic list */}
                  {/* {Array.from({ length: Math.ceil(totalVendors / pageSize) }, (_, index) => {
      const pageNumber = index + 1;
      if (pageNumber === currentPage) {
        return null; 
      }
      return (
        <button
          key={pageNumber}
          className="page-numbers"
          onClick={() => handlePageChange(pageNumber)}
        >
          {pageNumber}
        </button>
      );
    })} */}
                  <span className="page-numbers current" aria-current="page">
                    {currentPage}
                  </span>
                  <button
                    className="next page-numbers"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage >= Math.ceil(totalVendors / pageSize)}
                  >
                    <i className="bx bx-chevrons-right"></i>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VendorsListing;
