// import { useState, useContext } from "react";
import React, { useState, useEffect, useContext } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import { Tap4VendorContext } from "../../contexts";
import Cookies from 'js-cookie';

const NavbarThree = () => {
  // Add active class
  const [currentPath, setCurrentPath] = useState("");
  const router = useRouter();
  // console.log(router.asPath)

  useEffect(() => {
    setCurrentPath(router.asPath);
  }, [router]);

  const { toggleSideMenu, toggleProfileNavigation, displayAuthModal, toggleAuthModal, setUserRole, isAuthorized, toggleIsAuthorized, updateCallBackUrl } = useContext(Tap4VendorContext);
  const [showMenu, setshowMenu] = useState(false);
  const [displayMiniAuth, setDisplayMiniAuth] = useState(false);
  const [displayDropdownProfile, setDisplayDropdownProfile] = useState(false);

  const toggleMiniAuth = () => {
    setDisplayMiniAuth(!displayMiniAuth);
  };

  const toggleMenu = () => {
    setshowMenu(!showMenu);
  };

  const toggleDropdownProfile = () => {
    setDisplayDropdownProfile(!displayDropdownProfile);
  };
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
    updateCallBackUrl("")

    router.push("/")
  }
  return (
    <>
      <div className="navbar-area">
        <div className="miran-responsive-nav">
          <div className="miran-responsive-menu">
            <div
              onClick={() => toggleMenu()}
              className="hamburger-menu hamburger-two dashboard-hamburger"
            >
              {showMenu ? (
                <i className="bx bx-x"></i>
              ) : (
                <i className="bx bx-menu"></i>
              )}
            </div>
            <div
              className="responsive-burger-menu d-lg-none d-block"
              onClick={toggleSideMenu}
            >
              <span className="top-bar"></span>
              <span className="middle-bar"></span>
              <span className="bottom-bar"></span>
            </div>
          </div>
        </div>

        <div className={showMenu ? "miran-nav show" : "miran-nav"}>
          <nav className="navbar navbar-expand-md navbar-light">
            <div className="collapse navbar-collapse mean-menu">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link
                    href="/"
                    className={`nav-link ${currentPath === "/" && "active"}`}
                  >
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    href="/listing/vendors"
                    className={`nav-link ${currentPath.startsWith("/listing/vendors") && "active"}`}
                  >
                    All Vendors
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    href="/about/"
                    className={`nav-link ${currentPath === "/about/" && "active"}`}
                  >
                    About Us
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    href="/contact/"
                    className={`nav-link ${currentPath === "/contact/" && "active"}`}
                  >
                    Contact
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    href="/blogs/" // Correct path for Blogs
                    className={`nav-link ${currentPath === "/blogs/" && "active"}`}
                  >
                    Blogs
                  </Link>
                </li>
              </ul>

              <div className="others-option d-flex align-items-center">
                <div className="option-item">
                  <div className="dropdown profile-nav-item menu-profile-one">
                    <Link
                      href="#"
                      className="dropdown-toggle"
                      role="button"
                      data-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded={displayDropdownProfile} // Correct state
                    >
                      <div className="menu-profile" onClick={toggleDropdownProfile}>
                        <img
                          src="/images/user1.jpg"
                          className="rounded-circle"
                          alt="image"
                        />
                        <span className="name">My Account</span>
                        <span className="chevron-icon">&#x25B2;</span>
                      </div>
                    </Link>

                    <div
                      className={displayDropdownProfile ? "dropdown-menu show" : "dropdown-menu"}
                    >
                      <div className="dropdown-header d-flex flex-column align-items-center">
                        {/* Optional Profile Image Here */}
                      </div>

                      <div className="dropdown-body">
                        <ul className="profile-nav p-0 pt-3">
                          {/* <li className="nav-item">
                                    <Link href="/marketingManagerDashboard/favorites" className="nav-link">
                                        <i className="bx bx-user"></i>{" "}
                                        <span>Dashboard</span>
                                    </Link>
                                </li> */}
                        </ul>
                      </div>

                      <div className="dropdown-body">
                        <ul className="profile-nav p-0 pt-3">
                          <li className="nav-item">
                            <a onClick={logOutStatically} className="nav-link">
                              <i className="bx bx-log-out"></i>{" "}
                              <span>Logout</span>
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </nav>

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

            <div className={displayMiniAuth ? "container active" : "container"}>
              <div className="option-inner">
                <div className="others-option">
                  <div className="option-item">
                    <div className="dropdown profile-nav-item">
                      <Link
                        href="#"
                        className="dropdown-toggle"
                        role="button"
                        data-toggle="dropdown"
                        aria-haspopup="true"
                        aria-expanded="false"
                      >
                        <div
                          className="menu-profile"
                          onClick={toggleDropdownProfile}
                        >
                          <img
                            src="/images/user1.jpg"
                            className="rounded-circle"
                            alt="image"
                          />
                          <span className="name">My Account</span>
                        </div>
                      </Link>

                      <div
                        className={
                          displayDropdownProfile
                            ? "dropdown-menu show"
                            : "dropdown-menu"
                        }
                      >
                        <div className="dropdown-header d-flex flex-column align-items-center">
                          <div className="figure mb-3">
                            <img
                              src="/images/user1.jpg"
                              className="rounded-circle"
                              alt="image"
                            />
                          </div>

                          <div className="info text-center">
                            <span className="name">Andy Smith</span>
                            <p className="mb-3 email">hello@androsmith.com</p>
                          </div>
                        </div>

                        <div className="dropdown-body">
                          <ul className="profile-nav p-0 pt-3">
                            <li className="nav-item">
                              <Link href="/" className="nav-link">
                                <i className="bx bx-user"></i>{" "}
                                <span>Dashboard</span>
                              </Link>
                            </li>

                            <li className="nav-item">
                              <Link
                                href="/dashboard/messages/"
                                className="nav-link"
                              >
                                <i className="bx bx-envelope"></i>{" "}
                                <span>Messages</span>
                              </Link>
                            </li>

                            <li className="nav-item">
                              <Link
                                href="/dashboard/bookmarks/"
                                className="nav-link"
                              >
                                <i className="bx bx-edit-alt"></i>{" "}
                                <span>Bookings</span>
                              </Link>
                            </li>

                            <li className="nav-item">
                              <Link
                                href="/dashboard/profile/"
                                className="nav-link"
                              >
                                <i className="bx bx-cog"></i>{" "}
                                <span>Settings</span>
                              </Link>
                            </li>
                          </ul>
                        </div>

                        <div className="dropdown-footer">
                          <ul className="profile-nav">
                            <li className="nav-item">
                              <Link href="/" className="nav-link">
                                <i className="bx bx-log-out"></i>{" "}
                                <span>Logout</span>
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="option-item">
                    <Link href="/dashboard/add-listing" className="default-btn">
                      <i className="flaticon-more"></i> Add Listing
                    </Link>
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

export default NavbarThree;
