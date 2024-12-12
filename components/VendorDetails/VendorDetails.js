import React, { useState, useEffect, useContext } from "react";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faComment } from "@fortawesome/free-solid-svg-icons";
import { Tap4VendorContext } from "../../contexts";
import ChatModal from "../Common/ChatModal";
import toast from "react-hot-toast";
import { addToFavorites } from "../../apiClients/marketingManager/marketingManagerApiClient";
import { ApiResponseStatus } from "../../utils/apiResponseStatus";
import { useRouter } from 'next/router';
import { CircularProgress, Box } from '@mui/material';
import { getVendorDetails, getFilteredProducts } from '../../pages/api/services/GetVendorDetails';
import Loader from "../Shared/Loader";
const settings = {
  dots: true,
  infinite: false,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: true,
};

const VendorDetailsComponent = () => {
  const { isChatOpen, displayAuthModal, toggleAuthModal, openChat, updateCallBackUrl } = useContext(Tap4VendorContext);
  const [vendorDetails, setVendorDetails] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFavoriteVendor, setFavoriteVendor] = useState(false);
  const [categoryDetails, setCategoryDetails] = useState(null);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const router = useRouter();
  const { id } = router.query;
  // console.log(id,"changes test company ")

  const handleChatOpen = () => {
    openChat();
  };

  const toggleFavorite = async () => {
    try {
      const addToFavoriteResponse = await addToFavorites(vendorDetails.vendorBusiness.vendorId);
      if (addToFavoriteResponse.status === ApiResponseStatus.success) {
        setFavoriteVendor(!isFavoriteVendor);
        if (!isFavoriteVendor) {
          toast.success('Added to favourites.');
        } else {
          toast.error("Removed from favorites.");
        }
      } else {
        toast.error('Some error occurred. Please try again.');
      }
    } catch (error) {
      toast.error('Some error occurred. Please try again.');
    }
  };

  useEffect(() => {
    if (id) {
      fetchVendorDetails(id);
    }
  }, [id]);

  const fetchVendorDetails = async (vendorId) => {
    try {
      const data = await getVendorDetails(vendorId);
      setVendorDetails(data);
      setCategoryDetails(data?.category);
      console.log(data?.category,"test response ")

      // Initialize selected categories to be all checked
      setSelectedCategoryIds(data?.category.map(cat => cat.id));

      setFilteredProducts(data?.vendorProduct);
    } catch (error) {
      console.error("Failed to fetch vendor details", error);
    }
  };

  const handleCategoryChange = async (categoryId, isChecked) => {
    let updatedCategoryIds = [...selectedCategoryIds];
    if (isChecked) {
      updatedCategoryIds.push(categoryId);
    } else {
      updatedCategoryIds = updatedCategoryIds.filter(id => id !== categoryId);
    }
    setSelectedCategoryIds(updatedCategoryIds);
    await fetchFilteredProducts(updatedCategoryIds);
  };

  const fetchFilteredProducts = async (categoryIds) => {
    try {
      const data = await getFilteredProducts(categoryIds, id);
      setFilteredProducts(data);
    } catch (error) {
      console.error("Failed to fetch filtered products", error);
    }
  };

  useEffect(() => {
    if (displayAuthModal) {
      toggleAuthModal();
    }
  }, []);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const productsPerPage = 4;
  const totalPages = Math.ceil(filteredProducts?.length / productsPerPage);
  const currentProducts = filteredProducts?.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  if (!vendorDetails) return (
    <div>
    <Loader/>
    </div>
  );

  return (
    <>
      {isChatOpen && <ChatModal />}
      <section className="listings-details-area pb-70">
        <div className="listings-details-image">
          <img src="/images/listings-details.jpg" alt="image" />
          <div className="container">
            <div className="container">
              <div className="listings-details-content">
                <span className="meta">
                  <i className="flaticon-furniture-and-household"></i>
                  {vendorDetails.company}
                </span>
                <h3>{vendorDetails.firstName} {vendorDetails.lastName}</h3>
                <ul className="d-flex align-items-center">
                  <li className="phone-number">
                    <a href={vendorDetails.website} target="_blank">
                      <i className="bx bx-globe"></i> {vendorDetails.website}
                    </a>
                  </li>
                  <li className="phone-number">
                    <a href={vendorDetails.vendorContat.length > 0 ? vendorDetails.vendorContat[0].email : 'N/A'} target="_blank">
                      <i className="bx bx-envelope"></i> {vendorDetails.vendorContat.length > 0 ? vendorDetails.vendorContat[0].email : 'N/A'}
                    </a>
                  </li>
                  <li className="time">
                    <i className="bx bx-time-five"></i>
                    <span>Established since</span>
                    {vendorDetails.yearEstablished}
                  </li>
                  <li className="location">
                    <i className="bx bx-map"></i>
                    <span>Location</span>
                    {vendorDetails?.vendorAddress?.[0]?.address}, {vendorDetails.vendorAddress?.[0]?.city}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-lg-9 col-md-12">
              <div className="listings-details-desc">
                <h3>{vendorDetails.company}</h3>
                <p>
                  Welcome to {vendorDetails.company} founded by {vendorDetails.firstName} {vendorDetails.lastName}.
                  We serve a variety of products including {vendorDetails.vendorProduct.map(product => <strong key={product.productName}>{product.productName}</strong>).reduce((prev, curr) => [prev, ', ', curr])}, etc.
                </p>
                <h3>Our Product Categories</h3>
                <div className="category-container">
                  {categoryDetails && categoryDetails.map((item, index) => (
                    <div key={index} className="category-filter">
                      <input
                        type="checkbox"
                        id={`category-${index}`}
                        value={item.id}
                        checked={selectedCategoryIds.includes(item.id)} // Check by default and toggle
                        onChange={(e) => handleCategoryChange(item.id, e.target.checked)}
                      />
                      <label htmlFor={`category-${index}`}>{item.name}</label>
                    </div>
                  ))}
                </div>

                <h3>Products</h3>
                <div id="pricing">
                  {currentProducts.map((product, index) => (
                    <div key={index} className="product-card">
                      <div className="product-image">
                        <Swiper
                          loop={true}
                          navigation={true}
                          modules={[Navigation]}
                          className="listings-image-slides"
                        >
                          {product.productPhotos.map((photo, imgIndex) => (
                            <SwiperSlide key={imgIndex}>
                              <div className="single-image">
                                <img src={photo.fileName} alt={`${product.name} ${imgIndex + 1}`} />
                              </div>
                            </SwiperSlide>
                          ))}
                        </Swiper>
                      </div>
                      <h4>{product.productName}</h4>
                      <p className="product-cart">{product.description}</p>
                      <div className="product_info">
                      
                        
                      <div>
                          <strong>Months available:</strong>
                          <span>{product.availability}</span>
                        </div>
                        <div>
                          <strong>Varieties available:</strong>
                          <span>{product.numOfVarieties}</span>
                        </div>
                        <div className="catagory_product">
                        <strong>Category:</strong>
                          <span>{product.categoryName}</span>
                        </div>
                        <div>
                          
                          <span className="statuss" style={{ backgroundColor: product.isOrganic ? 'green' : 'red' }}>
                                  {product.isOrganic ? 'organic' : 'No organic'}
                              </span>
                        </div>
                      
                      </div>
                      
                    </div>
                  ))}
                </div>
                <div className="col-lg-12 col-md-12">
                  <div className="pagination-area text-center">
                    <button
                      className="prev page-numbers"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <i className="bx bx-chevrons-left"></i>
                    </button>
                    <span className="page-numbers current" aria-current="page">
                      {currentPage}
                    </span>
                    <button
                      className="prev page-numbers"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      <i className="bx bx-chevrons-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-12">
              <div className="listings-sidebar">
                <div className="listings-widget book_listings">
                  <a href="#" className="default-btn">
                    Hire me
                  </a>
                </div>

                <div className="listings-widget listings_contact_details">
                  <h3>
                    <span className="favorite-details" style={{ cursor: 'pointer' }} onClick={toggleFavorite}>
                      <FontAwesomeIcon icon={faHeart} className="addTo-favorites" style={{ color: isFavoriteVendor ? "red" : "inherit" }} />
                      <span className="favorite-txt" style={{ color: isFavoriteVendor ? "red" : "inherit" }}>
                        {isFavoriteVendor ? "Remove from favorites" : "Add to favorites"}
                      </span>
                    </span>
                    <span className="chat-details" style={{ cursor: 'pointer' }} onClick={handleChatOpen}>
                      <FontAwesomeIcon icon={faComment} className="chat" />
                      <span className="chat-txt">Chat Now</span>
                    </span>
                  </h3>
                </div>

                <div className="listings-widget">
                  <h3>Business Info</h3>
                  <ul className="info" style={{ listStyleType: 'none', paddingLeft: 0 }}>
                    <li>
                      <i className="bx bx-user"></i> <strong> Name </strong> -
                      <span>{vendorDetails.firstName} {vendorDetails.lastName}</span>
                    </li>
                    <li>
                      <i className="bx bx-envelope"></i> <strong> Email </strong>-
                      <span>{vendorDetails.vendorContat.length > 0 ? vendorDetails.vendorContat[0].email : 'N/A'}</span>
                    </li>
                    <li>
                      <i className="bx bx-phone"></i><strong> Phone </strong>-
                      <span>{vendorDetails.vendorContat.length > 0 ? vendorDetails.vendorContat[0].mobile : 'N/A'}</span>
                    </li>
                    <li>
                      <i className="flaticon-furniture-and-household"></i> <strong> Category </strong>-
                      <span>{categoryDetails && categoryDetails?.map((item, index) => (
                        <span key={index}>{item.name}{index < categoryDetails && categoryDetails.length - 1 ? ', ' : ''}</span>
                      ))}</span>
                    </li>
                    <li>
                      <i className="bx bx-globe"></i><strong> Website </strong> - 
                      <span>{vendorDetails.website}</span>
                    </li>
                    <li>
                      <i className="bx bx-map"></i><strong> Location </strong> - 
                      <span>{vendorDetails.vendorAddress[0].city}, {vendorDetails.vendorAddress[0].country}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default VendorDetailsComponent;
