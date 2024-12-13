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

const VendorsListing = ({ filterCriteria, onFilterChange }) => {
  // State hooks
  const vendorRefs = useRef({});
  const [vendorsData, setVendorsData] = useState([]);
  const [totalVendors, setTotalVendors] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(9);
  const [sortOption, setSortOption] = useState('Default');
  const [favoriteVendors, setFavoriteVendors] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { 
    isChatOpen, 
    openChat, 
    isAuthorizedCookie, 
    userRole, 
    setSelectedVendorId, 
    updateCallBackUrl 
  } = useContext(Tap4VendorContext);

  // Fetch vendors data from the service
  const fetchVendors = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await vendorService.fetchVendors(filterCriteria, currentPage, pageSize);
      
      if (response.success) {
        setVendorsData(response.data);
        setTotalVendors(response.totalCount);
      } else {
        setError('Failed to fetch vendors');
      }
    } catch (err) {
      setError('An error occurred while fetching vendors');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, [currentPage, pageSize, filterCriteria]);

  // Toggle the favorite status of a vendor
  const toggleFavorite = (vendorId) => {
    setFavoriteVendors(prev => {
      const isFavorite = prev[vendorId];
      toast(isFavorite ? "Removed from favorites" : "Added to favorites", {
        type: isFavorite ? "error" : "success"
      });
      return { ...prev, [vendorId]: !isFavorite };
    });
  };

  // Open the chat modal
  const handleChatOpen = (vendorId) => {
    setSelectedVendorId(vendorId);
    openChat();
  };

  // Sorting logic based on the selected sort option
  const sortedVendors = () => {
    const vendorsToSort = [...vendorsData];
    switch (sortOption) {
      case 'a-z':
        return vendorsToSort.sort((a, b) => a.company.localeCompare(b.company));
      case 'z-a':
        return vendorsToSort.sort((a, b) => b.company.localeCompare(a.company));
      case 'rating':
        return vendorsToSort.sort((a, b) => b.rating - a.rating);
      case 'location':
        return vendorsToSort.sort((a, b) => a.city.localeCompare(b.city));
      default:
        return vendorsToSort;
    }
  };

  // Handle page changes for pagination
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Pagination rendering logic
  const renderPagination = () => {
    const totalPages = Math.ceil(totalVendors / pageSize);
    
    return (
      <div className="pagination-area text-center">
        <button
          className="prev page-numbers"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <i className="bx bx-chevrons-left"></i>
        </button>

        {Array.from({ length: totalPages }, (_, index) => {
          const pageNumber = index + 1;
          const isCurrentPage = pageNumber === currentPage;
          const showPage = 
            pageNumber === 1 || 
            pageNumber === totalPages ||
            (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1);

          if (!showPage) {
            if (pageNumber === currentPage - 2 || pageNumber === currentPage + 2) {
              return <span key={pageNumber} className="page-numbers dots">...</span>;
            }
            return null;
          }

          return (
            <button
              key={pageNumber}
              className={`page-numbers ${isCurrentPage ? 'current' : ''}`}
              onClick={() => !isCurrentPage && handlePageChange(pageNumber)}
              disabled={isCurrentPage}
            >
              {pageNumber}
            </button>
          );
        })}

        <button
          className="next page-numbers"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
        >
          <i className="bx bx-chevrons-right"></i>
        </button>
      </div>
    );
  };

  // Error handling display
  if (error) {
    return (
      <div className="error-container text-center py-8">
        <p className="text-red-500">{error}</p>
        <button 
          onClick={fetchVendors}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      {isChatOpen && <ChatModal />}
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
                    {totalVendors > 0 ? (
                      <>We found <span className="count">{totalVendors}</span> listings available for you</>
                    ) : (
                      <>No listings available for you</>
                    )}
                  </p>
                </div>
                <div className="col-lg-7 col-md-6 ordering">
                  <div className="d-flex justify-content-end align-items-center">
                    <label className="mr-2">Sort By:</label>
                    <div className="select-box">
                      <select 
                        className="blog-select" 
                        value={sortOption} 
                        onChange={(e) => setSortOption(e.target.value)}
                      >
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

              {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
                  <CircularProgress />
                </Box>
              ) : (
                <>
                  <div className="row">
                    {sortedVendors().map((vendor) => (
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
                              <Link href={{ pathname: `/vendorDetails/${ vendor.id }`}} className="default-btn" onClick={() => updateCallBackUrl(window.location.href)}>
                                View Details
                              </Link>
                            </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {renderPagination()}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VendorsListing;
