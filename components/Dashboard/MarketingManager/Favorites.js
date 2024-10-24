import React, { useState, useContext } from "react";
import Link from "next/link";
import Sidebar from "../Chat/Sidebar";
import { Tap4VendorContext } from "../../../contexts";
import { faComment, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { vendors } from "../../../utils/commonData";
import ChatModal from "../../Common/ChatModal";


const Favorites = () => {

    const { isChatOpen, setIsChatOpen, openChat } = useContext(Tap4VendorContext);



    //const displayedVendors = sortedVendors();

    const displayedVendors = vendors;

    const handleChatOpen = () => {
        openChat();
    }

    return (
        <>
            {isChatOpen ? <ChatModal /> : ""}
            <div className="listings-area ">
                <div className="container">
                    <h2 style={{textAlign: "center"}}>Favorites</h2>
                    <div className="row">

                        <div className="col-lg-12 col-md-12">
                            <div className="listings-grid-sorting row align-items-center">
                                <div className="col-lg-5 col-md-6 result-count">
                                    <p className="ms-4">
                                        {displayedVendors.length > 0 ? (
                                            <>We found <span className="count">{displayedVendors.length}</span> favorites available for you</>
                                        ) : (
                                            <>No listings available for you</>
                                        )}
                                    </p>
                                </div>


                            </div>

                            <div className="row ms-3">
                                {displayedVendors.map((vendor) => (
                                    <div className="col-lg-4 col-md-4" key={vendor.vendorId}>
                                        <div className="single-listings-item list-single-display" style={{ position: 'relative' }}>
                                            <div className="row m-0">
                                                <div className="col-lg-12 p-0">
                                                    <div className="listings-image">
                                                        <img src={vendor.profilePicUrl} alt={vendor.businessName} />
                                                    </div>
                                                </div>

                                                <div className="col-lg-12 p-0">
                                                    <div className="listings-content">
                                                        <div className="d-flex justify-content-between align-items-start">
                                                            <span className="status">
                                                                <i className="flaticon-save"></i> Available
                                                            </span>
                                                            <span
                                                                className="remove-favorite me-2"
                                                                onClick={() => removeFromFavorites(vendor.vendorId)}
                                                                style={{ cursor: 'pointer' }}
                                                            >
                                                                <FontAwesomeIcon icon={faTimes} className="text-danger remove-favorites" />
                                                                <span className="tooltip">Remove</span>
                                                            </span>
                                                        </div>
                                                        <div className="d-flex justify-content-between align-items-center">
                                                            <h3 className="mt-3">{vendor.businessName}</h3>
                                                            <span
                                                                className="chat-container"
                                                                onClick={handleChatOpen}
                                                                style={{ position: 'relative' }}
                                                            >
                                                                <FontAwesomeIcon icon={faComment} className="chat" />
                                                                <span className="tooltip">Connect</span>
                                                            </span>
                                                        </div>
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
                                                        </div>
                                                        <div className="d-flex align-items-center justify-content-between flex-wrap">
                                                            <ul className="listings-meta list-unstyled d-flex flex-wrap">
                                                                <li className="d-flex align-items-center me-3 mb-2">
                                                                    <i className="flaticon-furniture-and-household"></i>
                                                                    <span className="ms-2">{vendor.vendorType}</span>
                                                                    <i className="flaticon-pin ms-3"></i>
                                                                    <span className="ms-1">{vendor.city}, {vendor.country}</span>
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
}

export default Favorites;