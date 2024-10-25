import React from "react";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useState, useContext, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faComment } from "@fortawesome/free-solid-svg-icons";
import { Tap4VendorContext } from "../../contexts";
import ChatModal from "../Common/ChatModal";
import toast from "react-hot-toast";
import { getVendorDetails } from "../../apiClients/marketingManager/marketingManagerApiClient";
import { addToFavorites } from "../../apiClients/marketingManager/marketingManagerApiClient";
import { ApiResponseStatus } from "../../utils/apiResponseStatus";


const settings = {
  dots: true,
  infinite: false,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: true,
};

const vendorDetails = {


  "vendorId": "2",
  "coverPhoto": "",
  "businessInfo": {
    "businessName": "Business Name XYZ",
    "businessStructure": "Corporation",
    "vendorType": "Retailer",
    "businessOwners": "John Doe",
    "yearEstablished": "2015",
    "numberOfFullTimeEmployees": "50",
    "numberOfPartTimeEmployees": "10",
    "numberOfInterns": "5",
    "numberOfVolunteers": "2",
    "certifiedOrganic": false,
    "isFarmOrRanch": "Yes",
    "acresCultivated": "20"
  },
  "productListing": [
    {
      "productImages": ["/images/organicApples1.jfif", "/images/organicApples2.jfif", "/images/organicApples3.jfif", "/images/organicApples4.jfif"],
      "productName": "Organic Apples",
      "productDescription": "Fresh organic apples from our farm.",
      "price": "$3.00",
      "varieties": "5"
    },
    {
      "productImages": ["/images/organicCarrots1.jfif", "/images/organicCarrots2.jfif"],
      "productName": "Organic Carrots",
      "productDescription": "Crunchy organic carrots.",
      "price": "$2.50",
      "varieties": "7"
    },
    {
      "productImages": ["/images/organicOranges1.jfif", "/images/organicOranges2.jfif"],
      "productName": "Fresh Oranges",
      "productDescription": "Fresh and best oranges.",
      "price": "$2.50",
      "varieties": "4"
    },
    {
      "productImages": ["/images/organicGrapes1.jfif", "/images/organicGrapes2.jfif"],
      "productName": "Fresh Grapes",
      "productDescription": "Fresh and healthy grapes.",
      "price": "$2.50",
      "varieties": "10"
    },
    {
      "productImages": ["/images/organicKiwi1.jfif", "/images/organicKiwi2.jfif"],
      "productName": "Organic Kiwi",
      "productDescription": "Fresh and organic kiwi.",
      "price": "$2.50",
      "varieties": "12"
    }
  ],
  "contactInfo": {
    "contactType": "Primary",
    "name": "Jane Smith",
    "phone": "123-456-7890",
    "mobile": "987-654-3210",
    "fax": "N/A",
    "email": "jane@seasonalselections.com",
    "country": "USA",
    "address1": "123 Main St",
    "address2": "Apt 4B",
    "city": "New York",
    "state": "NY",
    "zip": "10001"
  },
  "addressInfo": {
    "country": "USA",
    "address1": "123 Main St",
    "address2": "Apt 4B",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001"
  }
}

const VendorDetailsComponent = () => {

  const { isChatOpen, displayAuthModal, toggleAuthModal, openChat, updateCallBackUrl } = useContext(Tap4VendorContext);
  // const [vendorDetails, setVendorDetails] = useState(null);  
  const [visibleProducts, setVisibleProducts] = useState(2);
  const [isFavoriteVendor, setFavoriteVendor] = useState(false);

  const vendorId = new URLSearchParams(location.search).get('');

  const handleChatOpen = () => {
    openChat();
  }

  const handleLoadMore = () => {
    setVisibleProducts((prev) => prev + 2); // Load 2 more products
  };

  const toggleFavorite = async () => {
    //UnComment the below code to call the API.

    // const addToFavoriteResponse = await addToFavorites(vendorDetails.vendorId);
    // if(addToFavoriteResponse.status === ApiResponseStatus.success)
    //   {
    //     setFavoriteVendor(!isFavoriteVendor)
    //     if (!isFavoriteVendor) {
    //       toast.success('Added to favourites.')
    //     }
    //     else {
    //       toast.error("Removed from favorites.")
    //     }
    // }
    // else
    // {
    //   toast.error('Some error occured. Please try again.')
    // }


    setFavoriteVendor(!isFavoriteVendor)
    if (!isFavoriteVendor) {
      toast.success('Added to favourites.')
    }
    else {
      toast.error("Removed from favorites.")
    }

  };

  useEffect(() => {
    updateCallBackUrl("");
    console.log("setting callbackURL as empty")
  }, [])

  //unComment the below code to fetch the vendor details from the API.

  // useEffect(() => {
  //   const fetchVendorDetails = async () => {
  //     try {
  //       const vendorDetailsResponse = await getVendorDetails(vendorId);
  //       setVendorDetails(vendorDetailsResponse.data);
  //     } catch (error) {
  //       console.error("Failed to fetch vendor details", error);
  //     }
  //   };

  //   fetchVendorDetails();
  // }, [vendorId]);

  useEffect(() => {
    if (displayAuthModal) {
      toggleAuthModal();
    }
  }, []);

  return (
    <>
      {isChatOpen ? <ChatModal /> : ""}
      <section className="listings-details-area pb-70">
        <div className="listings-details-image">
          <img src="/images/listings-details.jpg" alt="image" />

          <div className="container">
            <div className="container">
              <div className="listings-details-content">
                <span className="meta">
                  <i className="flaticon-furniture-and-household"></i>
                  {vendorDetails.businessInfo.vendorType}
                </span>

                <h3>{vendorDetails.businessInfo.businessName}</h3>

                <ul className="d-flex align-items-center">
                  <li className="phone-number">
                    <a href="#">
                      <i className="bx bx-phone"></i> {vendorDetails.contactInfo.mobile}
                    </a>
                  </li>
                  <li className="phone-number">
                    <a href="#">
                      <i className="bx bx-mail-send"></i> {vendorDetails.contactInfo.email}
                    </a>
                  </li>
                  <li className="time">
                    <i className="bx bx-time-five"></i>
                    <span>Established since</span>
                    {vendorDetails.businessInfo.yearEstablished}
                  </li>
                  <li className="location">
                    <i className="bx bx-map"></i>
                    <span>Location</span>
                    {vendorDetails.addressInfo.city}, {vendorDetails.addressInfo.country}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="container-fluid">
            <ul className="share-save">
              <li>

                <div className="social">
                  <a href="#" target="_blank">
                    <i className="bx bxl-facebook"></i>
                  </a>
                  <a href="#" target="_blank">
                    <i className="bx bxl-pinterest"></i>
                  </a>
                  <a href="#" target="_blank">
                    <i className="bx bxl-twitter"></i>
                  </a>
                  <a href="#" target="_blank">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                  <a href="#" target="_blank">
                    <i className="bx bxl-whatsapp"></i>
                  </a>
                </div>
              </li>

            </ul>
          </div>
        </div>

        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-md-12">
              <div className="listings-details-desc">
                <h3>{vendorDetails.businessInfo.businessName}</h3>
                <p>
                  Welcome to {vendorDetails.businessInfo.businessName} founded by {vendorDetails.businessInfo.businessOwners}.
                  We serve a variety of products including {vendorDetails.productListing.map(product => <strong key={product.productName}>{product.productName}</strong>).reduce((prev, curr) => [prev, ', ', curr])}, etc.                </p>


                <h3>Our Product Categories</h3>
                <ul className="amenities-list">
                  <li>
                    <span>
                      <i className="bx bx-check"></i> Fruits
                    </span>
                  </li>
                  <li>
                    <span>
                      <i className="bx bx-check"></i> Vegetables
                    </span>
                  </li>

                </ul>

                <h3>Products</h3>
                <div id="pricing">
                  {vendorDetails.productListing.slice(0, visibleProducts).map((product, index) => (
                    <div key={index} className="product-card">
                      <div className="product-image">
                        <Swiper
                          loop={true}
                          navigation={true}
                          modules={[Navigation]}
                          className="listings-image-slides"
                        >
                          {product.productImages.map((image, imgIndex) => (
                            <SwiperSlide key={imgIndex}>
                              <div className="single-image">
                                <img src={image} alt={`${product.productName} ${imgIndex + 1}`} />
                                {/* <Link href="/single-listings" className="link-btn"></Link> */}
                              </div>
                            </SwiperSlide>
                          ))}
                        </Swiper>
                      </div>
                      <h4>{product.productName}</h4>
                      <p>{product.productDescription}</p>
                      <p>
                        <span></span>
                      </p>

                      <div>
                        <strong>Varities available:   </strong>
                        <span>  {product.varieties}</span>
                      </div>
                      <div>
                        <strong>Months available:</strong>
                        <p>Jan, Feb, Mar, Nov, Dec</p>
                      </div>

                    </div>
                  ))}
                </div>
                {visibleProducts < vendorDetails.productListing.length && (
                  <div className="load-more-container">
                    <button onClick={handleLoadMore} className="default-btn">Load More</button>
                  </div>

                )}

              </div>
            </div>

            <div className="col-lg-4 col-md-12">
              <div className="listings-sidebar">
                <div className="listings-widget book_listings">
                  <a href="#" className="default-btn">
                    Hire me
                  </a>
                </div>

                <div className="listings-widget listings_contact_details">
                  <h3>  <span className="favorite-details" style={{ cursor: 'pointer' }} onClick={() => toggleFavorite()}>  <FontAwesomeIcon icon={faHeart} className="addTo-favorites " style={{ color: isFavoriteVendor ? "red" : "inherit" }} /><span className="ms-5">Add To Favourites</span></span></h3>
                  <h3>    <span className="chat-details" style={{ cursor: 'pointer' }} onClick={handleChatOpen}>  <FontAwesomeIcon icon={faComment} className="chat " /><span className="ms-5">Connect with me</span></span></h3>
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
