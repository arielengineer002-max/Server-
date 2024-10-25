import React, { useState, useEffect, useContext } from "react";
import { parseCookies } from "nookies";
import { Tap4VendorContext } from "../../contexts";
import { handleLogout } from "../../utils/auth";
import Link from "next/link";
import { useRouter } from "next/router";
import { withAuth } from "../Hoc/Auth";
import { Roles } from "../../utils/allowedRoles";
import toast from "react-hot-toast";
import Cookies from 'js-cookie'

const DashboardNavbar = ({ isAuthorized, isValidRole }) => {
  const { displaySideMenu, toggleSideMenu, displayAuthModal, toggleAuthModal, toggleProfileNavigation, toggleIsAuthorized, setUserRole, updateCallBackUrl } = useContext(Tap4VendorContext);

  const router = useRouter();
  const [currentPath, setCurrentPath] = useState(router.asPath);
  const [display, setDisplay] = useState(false);
  const { token } = parseCookies();
  const [listingsData, setListingsData] = useState([]);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    setCurrentPath(router.pathname);
    console.log("Current Path:", router.asPath);

    if (loading) {
      setLoading(false);
      return;
    }

    if (!isAuthorized) {
      toast.error("Please login to continue.");
      if (!displayAuthModal) {
        toggleAuthModal();
      }
      router.push("/");
    } else if (isAuthorized && !isValidRole) {
      toast.error("Please login or register as a vendor.");
      if (!displayAuthModal) {
        toggleAuthModal();
      }
      router.push("/");
    } // Debugging log
  }, [router.pathname, isAuthorized, isValidRole, loading]);

  const logOutStatically = async () => {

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

  const activeList = listingsData.filter((list) => list.status === "active");
  const pendingList = listingsData.filter((list) => list.status === "pending");

  const isActive = (href) => {
    return ""
  };

  return (
    <div className={displaySideMenu ? "sidemenu-area active-sidemenu-area" : "sidemenu-area"}>
      <div className="sidemenu-header">
        <div className="logo">
          <Link href="/">
            <strong>tap4vendors</strong>
          </Link>
        </div>
        <div className="responsive-burger-menu d-block d-lg-none" onClick={toggleSideMenu}>
          <i className="bx bx-x"></i>
        </div>
      </div>

      <div className="sidemenu-body">
        <ul className="sidemenu-nav metisMenu h-100" id="sidemenu-nav" data-simplebar>
          <li className="nav-item-title">Main</li>

          <li className={`nav-item ${isActive('/dashboard/vendorDashboard')}`}>
            <Link href="/dashboard/vendorDashboard">
              <span className="icon">
                <i className="bx bx-home-circle"></i>
              </span>
              <span className={`menu-title ${currentPath === "/dashboard/vendorDashboard" ? 'active-link' : ''}`}>Dashboard</span>
            </Link>
          </li>

          <li className={`nav-item ${isActive('/vendorDashboard/messages')}`}>
            <Link href="/vendorDashboard/messages">
              <span className="icon">
                <i className="bx bx-home-circle"></i>
              </span>
              <span className={`menu-title ${currentPath === "/vendorDashboard/messages" ? 'active-link' : ''}`}>Messages</span>
              <span className="badge">3</span>
            </Link>
          </li>

          <li className="nav-item-title">Products</li>

          <li className={`nav-item `}>
            <Link href="/vendorDashboard/add-product">
              <span className="icon">
                <i className="bx bx-plus-circle"></i>
              </span>
              <span className={`menu-title ${currentPath === "/vendorDashboard/add-product" ? 'active-link' : ''}`}>Add Products</span>
            </Link>
          </li>

          <li className={`nav-item ${isActive('/vendorDashboard/products')}`}>
            <Link href="/vendorDashboard/products">
              <span className="icon">
                <i className="bx bx-package"></i>
              </span>
              <span className={`menu-title ${currentPath === "/vendorDashboard/products" ? 'active-link' : ''}`}>My Products</span>
            </Link>
          </li>

          {/* <li className="nav-item">
            <ul className={display ? "sidemenu-nav-second-level show" : "sidemenu-nav-second-level sidemenu-nav-display"}>
              <li className={`nav-item active-section ${isActive('/dashboard/my-listing/active')}`}>
                <Link href="/dashboard/my-listing/active">
                  <span className="menu-title">Active</span>
                  <span className="badge">{activeList.length}</span>
                </Link>
              </li>
              <li className={`nav-item active-section ${isActive('/dashboard/my-listing/pending')}`}>
                <Link href="/dashboard/my-listing/pending">
                  <span className="menu-title">Pending</span>
                  <span className="badge yellow">{pendingListing ? pendingListing.length : pendingList.length}</span>
                </Link>
              </li>
            </ul>
          </li> */}

          <li className="nav-item-title">Account</li>

          <li className={`nav-item ${isActive('/vendorDashboard/profile')}`}>
            <Link href="/vendorDashboard/profile">
              <span className="icon">
                <i className="bx bxs-user-circle"></i>
              </span>
              <span className={`menu-title ${currentPath === "/vendorDashboard/profile" ? 'active-link' : ''}`}>Profile</span>
            </Link>
          </li>

          <li className={`nav-item ${isActive('/vendorDashboard/profileSettings')}`}>
            <Link href="/vendorDashboard/profileSettings">
              <span className="icon">
                <i className="bx bx-wrench"></i>
              </span>
              <span className={`menu-title ${currentPath === "/vendorDashboard/profileSettings" ? 'active-link' : ''}`}>Settings</span>
            </Link>
          </li>

          <li className="nav-item">
            <Link href="#" className="global-pointer" onClick={logOutStatically}>
              <span className="icon">
                <i className="bx bx-log-out"></i>
              </span>
              <span className="menu-title">Logout</span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default withAuth(DashboardNavbar, [Roles.VENDOR]);
