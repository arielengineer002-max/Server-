import React, { useState, useEffect, useContext } from "react";
import { parseCookies } from "nookies";
import { Tap4VendorContext } from "../../../contexts";
import { handleLogout } from "../../../utils/auth";
import Link from "next/link";
import { useRouter } from "next/router";
import { withAuth } from "../../Hoc/Auth";
import { Roles } from "../../../utils/allowedRoles";
import toast from "react-hot-toast";
import Cookies from 'js-cookie';

const DashboardNavbar = ({ isAuthorized, isValidRole }) => {
    const { displaySideMenu, toggleSideMenu, toggleAuthModal, displayAuthModal, toggleProfileNavigation, toggleIsAuthorized, setUserRole, updateCallBackUrl } = useContext(Tap4VendorContext);
    const router = useRouter();
    const [currentPath, setCurrentPath] = useState("");
    const [display, setDisplay] = useState(false);
    const { token } = parseCookies();
    const [listingsData, setListingsData] = useState([]);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const [loading, setLoading] = useState(true);


    useEffect(() => {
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
            toast.error("Please login or register as a market manager.");
            if (!displayAuthModal) {
                toggleAuthModal();
            }
            router.push("/");
        }

        setCurrentPath(router.pathname);
    }, [router.pathname, isAuthorized, isValidRole, loading]);

    const activeList = listingsData.filter((list) => list.status === "active");
    const pendingList = listingsData.filter((list) => list.status === "pending");

    const listingToggle = () => {
        setDisplay(!display);
    };

    const logOutStatically = async () => {
        
        if (isLoggingOut) return; // Preventing multiple clicks
        setIsLoggingOut(true);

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
       
         NavigateToLogin();
        
    }

    const NavigateToLogin = () => {
        setIsLoggingOut(false)
        router.push("/")
    }

    return (
        <div className={displaySideMenu ? "sidemenu-area active-sidemenu-area" : "sidemenu-area"}>
            <div className="sidemenu-header">
                <div className="logo">
                    <Link href="/">
                        <strong> tap4vendors</strong>
                    </Link>
                </div>
                <div className="responsive-burger-menu d-block d-lg-none" onClick={toggleSideMenu}>
                    <i className="bx bx-x"></i>
                </div>
            </div>

            <div className="sidemenu-body">
                <ul className="sidemenu-nav metisMenu h-100" id="sidemenu-nav" data-simplebar>
                    <li className="nav-item-title">Main</li>

                    <li className="nav-item">
                        <Link href="/marketingManagerDashboard">
                            <span className="icon">
                                <i className="bx bx-home-circle"></i>
                            </span>
                            <span className={`menu-title ${currentPath === "/marketingManagerDashboard" ? 'active' : ''}`}>
                                Dashboard
                            </span>
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link href="/marketingManagerDashboard/favorites">
                            <span className="icon">
                                <i className="bx bx-star"></i>
                            </span>
                            <span className={`menu-title ${currentPath === "/marketingManagerDashboard/favorites" ? 'active' : ''}`}>
                                Favorites
                            </span>
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link href="/marketingManagerDashboard/messages">
                            <span className="icon">
                                <i className="bx bx-envelope-open"></i>
                            </span>
                            <span className={`menu-title ${currentPath === "/marketingManagerDashboard/messages" ? 'active' : ''}`}>
                                Messages
                            </span>
                            <span className="badge">3</span>
                        </Link>
                    </li>



                    <li className="nav-item-title">Account</li>

                    <li className="nav-item">
                        <Link href="/marketingManagerDashboard/profileSettings">
                            <span className="icon">
                                <i className="bx bx-wrench"></i>
                            </span>
                            <span className={`menu-title ${currentPath === "/marketingManagerDashboard/profileSettings" ? 'active' : ''}`}>
                                Settings
                            </span>
                        </Link>
                    </li>

                    <li className="nav-item">
                        <Link href="#" className="global-pointer" onClick={() => {logOutStatically()}}>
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

export default withAuth(DashboardNavbar, [Roles.Manager]);
