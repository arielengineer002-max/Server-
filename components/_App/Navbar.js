import React, { useState, useEffect, useContext } from "react";
import { toast } from "react-hot-toast";
import { Tap4VendorContext } from "../../contexts";
import { useRouter } from "next/router";
import Link from "next/link";
import Cookies from 'js-cookie';

// utils
import { handleLogout } from "../../utils/auth";

// component
import AuthModal from "../Authentication/AuthModal";
import MiniAuth from "../Authentication/MiniAuth";
import { Roles } from "../../utils/allowedRoles";

const Navbar = ({ }) => {
  const {
    toggleAuthModal,
    displayAuthModal,
    isAuthorizedCookie,
    showProfileNavigationCookie,
    toggleIsAuthorized,
    updateCallBackUrl,
    setUserRole,
    userRole,
    isViewPopup,
    toggleProfileNavigation
  } = useContext(Tap4VendorContext);

  const [displayMiniAuth, setDisplayMiniAuth] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [displayDropdownProfile, setDisplayDropdownProfile] = useState(false);
  const [showProfileNavigation, setShowProfileNavigation] = useState(false); // Default to false
  const router = useRouter();
  const isAuthorized = isAuthorizedCookie;

  useEffect(() => {
    // This effect runs on mount and updates the state once
    setShowProfileNavigation(showProfileNavigationCookie);
    
  }, [showProfileNavigationCookie]);

  // Sticky menu
  useEffect(() => {
    const showStickyMenu = () => {
      setSticky(window.scrollY >= 80);
    };

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", showStickyMenu);
      return () => window.removeEventListener("scroll", showStickyMenu);
    }
  }, []);

  const toggleMiniAuth = () => {
    setDisplayMiniAuth(!displayMiniAuth);
  };

  const toggleDropdownProfile = () => {
    setDisplayDropdownProfile(!displayDropdownProfile);
  };

  const handleChange = (e) => {
    const { value } = e.target;
    setKeyword(value);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword) {
      router.push(`/listings/?title=${keyword}`);
    } else {
      router.push("/");
    }
  };

  const [currentPath, setCurrentPath] = useState("");

  useEffect(() => {
    setCurrentPath(router.asPath);
  }, [router]);



  const logOutStatically = () => {

    toggleProfileNavigation();
    Cookies.set('userRole', '', { expires: 7 })
    if (displayAuthModal) {
      toggleAuthModal();
    }
    setUserRole("")
    if (isAuthorized) {
      toggleIsAuthorized();

    }
    updateCallBackUrl("");

    router.push("/")
  }

  return (
    <>
      <div className={(displayAuthModal || isViewPopup) ? "body_overlay open" : "body_overlay"}></div>
      <div className="navbar-area">
        <div className="miran-responsive-navs" style={{backgroundColor:"#000"}}>
          <div className="container">
            <div className="miran-responsive-menu text-center">
            <strong style={{color:"#fff"}}>Please note : This website is in pre-launch status and it is not live yet.</strong>
            </div>
          </div>
        </div>
      </div>

      <div className={sticky ? "is-sticky navbar-area" : "navbar-area"}>
        <div className="miran-responsive-nav">
          <div className="container">
            <div className="miran-responsive-menu">
              <div onClick={toggleMiniAuth} className="hamburger-menu hamburger-two">
                <i className={`bx ${displayMiniAuth ? "bx-x" : "bx-menu"}`}></i>
              </div>
              <div className="logo">
                <Link href="/">
                  <strong>tap4vendors</strong>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className={displayMiniAuth ? "miran-nav show" : "miran-nav"}>
          <div className="container-fluid">
            <nav className="navbar navbar-expand-md navbar-light">
              <div className="logo">
                <Link href="/">
                  <strong>tap4vendors</strong>
                </Link>
              </div>

              <div className="collapse navbar-collapse mean-menu">
                <ul className="navbar-nav">
                  <li className="nav-item">
                    <Link href="/" className={`nav-link ${currentPath === "/" && "active"}`}>Home</Link>
                  </li>
                  <li className="nav-item">
                    <Link href="/listing/vendors" className={`nav-link ${currentPath === "/listing/vendors/" && "active"}`}>All Vendors</Link>
                  </li>
                  <li className="nav-item">
                    <Link href="/about/" className={`nav-link ${currentPath === "/about/" && "active"}`}>About Us</Link>
                  </li>
                  <li className="nav-item">
                    <Link href="/contact/" className={`nav-link ${currentPath === "/contact/" && "active"}`}>Contact</Link>
                  </li>
                  <li className="nav-item">
                    <Link href="/contact/" className={`nav-link ${currentPath === "/contact/" && "active"}`}>Blogs</Link>
                  </li>
                </ul>

                <div className="others-option d-flex align-items-center">
                  <div className="option-item">
                    {showProfileNavigation ? (
                      <div className="dropdown profile-nav-item menu-profile-one">
                        <Link href="#" className="dropdown-toggle" role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                          <div className="menu-profile" onClick={toggleDropdownProfile}>
                            <img src="/images/user1.jpg" className="rounded-circle" alt="image" />
                            <span className="name">My Account</span>
                            <span className="chevron-icon">&#x25B2;</span>
                          </div>
                        </Link>

                        <div className={displayDropdownProfile ? "dropdown-menu show" : "dropdown-menu"}>
                          <div className="dropdown-header d-flex flex-column align-items-center">
                            {/* Optional header content can go here */}
                          </div>
                          <div className="dropdown-body">
                            <ul className="profile-nav p-0 pt-3">
                              <li className="nav-item">
                                {userRole === Roles.Manager ?
                                  (
                                    <Link href="/marketingManagerDashboard/favorites" className="nav-link">
                                      <i className="bx bx-user"></i>
                                      <span>Dashboard</span>
                                    </Link>
                                  ) :
                                  (
                                    <Link href="/dashboard/profile" className="nav-link">
                                      <i className="bx bx-user"></i>
                                      <span>Dashboard</span>
                                    </Link>
                                  )}

                              </li>
                            </ul>
                          </div>
                          <div className="dropdown-body">
                            <ul className="profile-nav p-0 pt-3">
                              <li className="nav-item">
                                <a onClick={logOutStatically} className="nav-link">
                                  <i className="bx bx-log-out"></i>
                                  <span>Logout</span>
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <span data-toggle="modal" onClick={toggleAuthModal} className="auth-one">
                        <i className="flaticon-user"></i> Login / Register
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </nav>
          </div>
        </div>

        <div className="others-option-for-responsive">
          <div className="container">
            <div className="dot-menu" onClick={toggleMiniAuth}>
              <div className="inner">
                <div className="circle circle-one"></div>
                <div className="circle circle-two"></div>
                <div className="circle circle-three"></div>
              </div>
            </div>
            <MiniAuth
              displayMiniAuth={displayMiniAuth}
              handleSearch={handleSearch}
              userRole={userRole}
              toggleAuthModal={toggleAuthModal}
              handleChange={handleChange}
              handleLogout={handleLogout}
            />
          </div>
        </div>
      </div>

      {/* ------ Auth Modal ------ */}
      <AuthModal />
    </>
  );
};

export default Navbar;
