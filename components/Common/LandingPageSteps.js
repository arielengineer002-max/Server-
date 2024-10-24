import React, { useContext, useState } from "react";
import { Tap4VendorContext } from "../../contexts";
import Link from "next/link";

const LandingPageSteps = () => {
    const { toggleAuthModal, toggleRegistrationPopup, updateCallBackUrl } = useContext(Tap4VendorContext);
    
    const [activeTab, setActiveTab] = useState("vendors");

    const openLoginDialogue = () => {
        updateCallBackUrl("");
        toggleAuthModal();
    }

    const content = (
        <>
            <div className="d-flex justify-content-center">
                {/* <h3 className="mb-3">{activeTab === "vendors" ? "Vendors" : "Market Managers"}</h3> */}
            </div>
            <div className="image-description-container mb-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 col-lg-4">
                            <div className="img-descripton-thumbnail d-flex">
                                <img
                                    src={activeTab === "vendors" ? "/images/VendorLandingPage.jpeg" : "/images/MarketManagerLandingPage.webp"}
                                    alt={activeTab === "vendors" ? "Vendor Description" : "Market Manager Description"}
                                    className="left-image w-100"
                                />
                            </div>
                        </div>
                        <div className="col-md-6 col-lg-8">
                            <div className="description">
                                <p>
                                    As a <strong>{activeTab === "vendors" ? "Vendor" : "Market Manager"}</strong>, you have the power to showcase your products to a broad audience. With our user-friendly interface, you can easily add and manage your product listings. Highlight key features, set competitive prices, and attract potential buyers effortlessly.
                                    You’ll also have the opportunity to receive offers from Market Managers actively seeking quality products. Responding to these offers allows you to negotiate terms that work best for your business.
                                    Additionally, you can keep your business information up to date and interact with Market Managers directly. Our platform provides insightful analytics to help you monitor your performance and make informed decisions for growth.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );

    return (
        <>
            <div className="landing-page-description py-5">
                <h2 className="mb-4">Our Market Participants</h2>
                
                <div className="tabs mb-5 d-flex justify-content-center">
                    <button
                        className={`tab-button ${activeTab === "vendors" ? "active" : ""}`}
                        onClick={() => setActiveTab("vendors")}
                    >
                       <strong>I am a Vendor</strong>
                    </button>
                    <button
                        className={`tab-button ${activeTab === "marketManagers" ? "active" : ""}`}
                        onClick={() => setActiveTab("marketManagers")}
                    >
                       <strong>I am a Market Manager</strong>
                    </button>
                </div>
                
                {content}

            </div>

            <div className="timeline-area ptb-60">
                <h2>How it works</h2>
                <div className="container">
                    <div className="main-timeline">
                        <div className="timeline">
                            <span className="icon"></span>
                            <div className="timeline-content">
                                <h3 className="title">New here?</h3>
                                <p className="description">
                                    Want to use the site features? Register according to your preference.
                                    <br />
                                    You can either register as a Market Manager or Vendor.
                                </p>
                                <a
                                    href="#"
                                    onClick={(e) => {
                                        toggleRegistrationPopup();
                                        toggleAuthModal();
                                    }}
                                    className="default-btn"
                                >
                                    Register Now
                                </a>
                            </div>
                        </div>

                        <div className="timeline">
                            <span className="icon"></span>
                            <div className="timeline-content">
                                <h3 className="title">Already have an account?</h3>
                                <p className="description">
                                    Login to access features according to your role.
                                </p>
                                <a href="#" onClick={openLoginDialogue} className="default-btn">
                                    Login Now
                                </a>
                            </div>
                        </div>

                        {/* Conditionally render content based on activeTab */}
                        {activeTab === "marketManagers" && (
                            <div className="timeline">
                                <span className="icon"></span>
                                <div className="timeline-content">
                                    <h3 className="title">Hire Vendors</h3>
                                    <p className="description">
                                        If you are a Market Manager, click below to view all the available vendors.
                                        <br />
                                        You can hire vendors, negotiate with them, and close the best possible deals.
                                    </p>
                                    <Link href="/listing/vendors" className="default-btn">
                                        View Vendors
                                    </Link>
                                </div>
                            </div>
                        )}

                        {activeTab === "vendors" && (
                            <div className="timeline">
                                <span className="icon"></span>
                                <div className="timeline-content">
                                    <h3 className="title">Are you a Vendor?</h3>
                                    <p className="description">
                                        Get listed and hired by professional Market Managers and close the best possible deals for your products.
                                    </p>
                                    <Link href="dashboard/profile" className="default-btn">
                                        Proceed
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default LandingPageSteps;
