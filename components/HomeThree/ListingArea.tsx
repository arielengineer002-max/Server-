import Link from "next/link";
import React from "react";

import { vendors } from "../../utils/commonData";

const ListingArea = () => {
  return (
    <>
      <section className="listings-area ptb-100 bg-f9f9f9">
        <div className="container">
          <div className="section-title">
            <h2>Our Recommendations</h2>
            
          </div>
          <div className="row">
  {vendors.slice(0, 4).map((vendor) => (
    <div key={vendor.vendorId} className="col-lg-6 col-md-6 col-sm-12 mb-4">
      <div className="single-listings-item">
        <div className="row m-0">
          <div className="col-lg-4 col-md-4 col-sm-12 p-0">
            <div className="products-image-home">
              <img src={vendor.profilePicUrl} alt="Vendor" className="img-fluid" />
            </div>
          </div>

          <div className="col-lg-8 col-md-8 col-sm-12 p-0">
            <div className="listings-content">
              <span className="status">
                <i className="flaticon-save"></i> Available
              </span>
              <span className="view-profile-home">
              <Link href={`/vendorDetails?${vendor.vendorId}`} className="default-btn">
                  View Profile
                </Link>
                </span>
              <div className="d-flex justify-content-between align-items-center my-2">
                <h3 className="mb-0">{vendor.businessName}</h3>
               
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <div className="rating">
                  <i className="bx bxs-star"></i>
                  <i className="bx bxs-star"></i>
                  <i className="bx bxs-star"></i>
                  <i className="bx bxs-star"></i>
                  <i className="bx bxs-star"></i>
                  <span className="count">(18)</span>
                </div>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <ul className="listings-meta mb-0 d-flex align-items-center">
                  <li className="mr-3">
                    <i className="flaticon-furniture-and-household"></i> {vendor.vendorType}
                  </li>
                  <li>
                    <i className="flaticon-pin"></i> {vendor.city}, {vendor.country} 
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ))}
</div>



          <div className="col-lg-12 col-md-12">
              <div className="more-listings-box">
                <Link href="/listing/vendors" className="default-btn">
                  Click here to view all listings
                </Link>
              </div>
            </div>
        </div>
      </section>
    </>
  );
};

export default ListingArea;
