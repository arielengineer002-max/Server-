import React, { useState, useContext, useEffect, useRef } from "react";
import Link from "next/link";
import Sidebar from "./Sidebar";
import { vendors } from "../../utils/commonData";
import { faComment, faHeart } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Tap4VendorContext } from "../../contexts";
import ChatModal from "../Common/ChatModal";
import toast from "react-hot-toast";
import { Roles } from "../../utils/allowedRoles";



const VendorsListing = ({ filterCriteria, onFilterChange }) => {

  //Ref object to store the reference of vendor
  const vendorRefs = useRef({});

  const { title = '', location = '', category = 'Select Category', vendorTypes = [] } = filterCriteria || {};
  const [sortOption, setSortOption] = useState('Default');
  const [favoriteVendors, setFavoriteVendors] = useState({});

  const filteredVendors = () => {
    return vendors.filter((vendor) => {
      const matchesTitle = title ? vendor.businessName.toLowerCase().startsWith(title.toLowerCase()) : true;
      const matchesLocation = location ? vendor.city.toLowerCase().startsWith(location.toLowerCase()) || vendor.country.toLowerCase().startsWith(location.toLowerCase()) || vendor.postalCode.startsWith(location.toLowerCase()) : true;
      const matchesCategory = category && category !== "Select Category"
        ? vendor.categories.map(cat => cat.toLowerCase()).includes(category.toLowerCase())
        : true;
      const matchesVendorType = vendorTypes.length > 0 ? vendorTypes.includes(vendor.vendorType) : true;

      return matchesTitle && matchesLocation && matchesCategory && matchesVendorType;
    });
  };

  const sortedVendors = () => {
    const vendorsToSort = filteredVendors();
    if (sortOption === 'a-z') {
      return [...vendorsToSort].sort((a, b) => a.businessName.localeCompare(b.businessName));
    } else if (sortOption === 'z-a') {
      return [...vendorsToSort].sort((a, b) => b.businessName.localeCompare(a.businessName));
    }
    return vendorsToSort;
  };

  const { isChatOpen, setIsChatOpen, openChat, isAuthorizedCookie, closeChat, userRole, selectedVendorId, setSelectedVendorId, updateCallBackUrl } = useContext(Tap4VendorContext);

  const toggleFavorite = (vendorId) => {
    setFavoriteVendors((prev) => {
      const isFavorite = prev[vendorId];


      if (!isFavorite) {
        toast.success("Added to favorites");
      } else {
        toast.error("Removed from favorites");
      }

      return {
        ...prev,
        [vendorId]: !isFavorite,
      };
    });
  };

  const displayedVendors = sortedVendors();

  const handleChatOpen = (vendorId) => {
    setSelectedVendorId(vendorId);
    openChat();
  }

  useEffect(() => {
    updateCallBackUrl("");
  }, [])

  useEffect(() => {

    if (!isAuthorizedCookie || userRole !== Roles.Manager) {
      // setSelectedVendorId(null);
      closeChat();
    }
  }, [isAuthorizedCookie, userRole]);

  useEffect(() => {

  console.log('selectedVendorId', selectedVendorId)

    // Scrolling to the respective vendor card when selectedVendorId changes
    if (selectedVendorId) {
      const vendorCard = vendorRefs.current[selectedVendorId];
      if (vendorCard) {
        vendorCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      setSelectedVendorId(null)
    }
  }, []);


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
                        <option value="a-z">a-z</option>
                        <option value="z-a">z-a</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                {displayedVendors.map((vendor) => (
                  <div className="col-lg-4 col-md-4" key={vendor.vendorId} ref={el => vendorRefs.current[vendor.vendorId] = el}>
                    <div className="single-listings-item list-single-display">
                      <div className="row m-0">
                        <div className="col-lg-12 p-0">
                          <div className="listings-image">

                            <img src={vendor.profilePicUrl} alt={vendor.businessName} />
                          </div>
                        </div>

                        <div className="col-lg-12 p-0">
                          <div className="listings-content">
                            <span className="status">
                              <i className="flaticon-save"></i> Available
                            </span>
                            <div className="d-flex align-items-center justify-content-between">
                              {isAuthorizedCookie && userRole === Roles.Manager
                              ?(
                                <span
                                className="addTo-favourites-container ms-1"
                                onClick={() => toggleFavorite(vendor.vendorId)}
                                style={{ position: 'relative' }}
                              >
                                <FontAwesomeIcon
                                  icon={faHeart}
                                  className="addTo-favorites"
                                  style={{ color: favoriteVendors[vendor.vendorId] ? "red" : "inherit" }}
                                />
                                <span className="tooltip">Add To Favourites</span>
                              </span>
                              ):
                              (<span></span>)
                              }
                             

                              <span
                                className="chat-container ms-5 "
                                onClick={() => handleChatOpen(vendor.vendorId)}
                                style={{ position: 'relative' }}
                              >
                                <FontAwesomeIcon
                                  icon={faComment}
                                  className="chat"
                                />
                                <span className="tooltip">Connect</span>
                              </span>
                            </div>

                            <h3 className="mt-3">{vendor.businessName}</h3>
                            <p>{vendor.budinessDescription}</p>
                            <div className="d-flex align-items-center justify-content-between">
                              <div className="rating">
                                <i className="bx bxs-star"></i>
                                <i className="bx bxs-star"></i>
                                <i className="bx bxs-star"></i>
                                <i className="bx bxs-star"></i>
                                <i className="bx bxs-star"></i>
                                <span className="count">(18)</span>

                              </div>
                              {/* <span
                                className="addTo-favourites-container"
                                onClick={() => toggleFavorite(vendor.vendorId)}
                                style={{ position: 'relative' }}
                              >
                                <FontAwesomeIcon
                                  icon={faHeart}
                                  className="addTo-favorites"
                                  style={{ color: favoriteVendors[vendor.vendorId] ? "red" : "inherit" }}
                                />
                                <span className="tooltip">Add To Favourites</span>
                              </span>
 */}

                            </div>
                            <div className="d-flex align-items-center justify-content-between flex-wrap">
                              <ul className="listings-meta list-unstyled d-flex flex-wrap"> {/* Added list-unstyled for cleaner styling */}
                                <li className="d-flex align-items-center me-3 mb-2"> {/* Flex container for icons and text */}
                                  <i className="flaticon-furniture-and-household"></i>
                                  <span className="ms-2">{vendor.vendorType}</span> {/* Added margin start for spacing */}
                                  <i className="flaticon-pin ms-3"></i>
                                  <span className="ms-1">{vendor.city}, {vendor.country}</span> {/* Added margin for spacing */}
                                </li>
                              </ul>
                            </div>


                            <div className="d-flex justify-content-center" style={{ marginTop: '20px' }}>
                              <Link href={`/vendorDetails?${vendor.vendorId}`} className="default-btn">
                                View Profile
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="col-lg-12 col-md-12">
                  <div className="pagination-area text-center">
                    <a href="#" className="prev page-numbers">
                      <i className="bx bx-chevrons-left"></i>
                    </a>
                    <span className="page-numbers current" aria-current="page">
                      1
                    </span>
                    <a href="#" className="page-numbers">2</a>
                    <a href="#" className="page-numbers">3</a>
                    <a href="#" className="page-numbers">4</a>
                    <a href="#" className="next page-numbers">
                      <i className="bx bx-chevrons-right"></i>
                    </a>
                  </div>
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
