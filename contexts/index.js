import { faSleigh } from "@fortawesome/free-solid-svg-icons";
import React, { createContext, useState, useEffect } from "react";
import Cookies from 'js-cookie';

const Tap4VendorContext = createContext();

const Tap4VendorProvider = ({ children }) => {
  const [displaySideMenu, setDisplaySideMenu] = useState(false);
  const [displayAuthModal, setDisplayAuthModal] = useState(false);
  const [isViewPopup, setIsViewPopup] = useState(false);
  const [activeListing, setActiveListing] = useState("");
  const [pendingListing, setPendingListing] = useState("");
  const [showRegistrationRolePopup, setShowRegistrationRolePopup] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showProfileNavigation, setShowProfileNavigation] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false); 
  const [userRole, setUserRole] = useState("");
  const [callBackUrl, setCallBackUrl] = useState("");
  const [selectedVendorId, setSelectedVendorId] = useState(null);

  useEffect(() => {
    setUserRole(Cookies.get('userRole'))
  }, [])

  const resetUserRole = () => {
    Cookies.set('userRole', '', {expires: 7})
  }

  const toggleSideMenu = () => {
    setDisplaySideMenu(!displaySideMenu);
  };


  const toggleProfileNavigation = () => {
    const showProfileNavigationCookie = Cookies.get('showProfileNavigationCookie') === 'true';
    if(showProfileNavigationCookie)
    {
      setShowProfileNavigation(!showProfileNavigation)
      Cookies.set('showProfileNavigationCookie', 'false', { expires: 7 })
    }
   else{
    setShowProfileNavigation(!showProfileNavigation)
    console.log('elseToggleProfNavContext')
    Cookies.set('showProfileNavigationCookie', 'true', { expires: 7 })
   }
  }

  const openChat = () => {
    console.log("isChatOpen", isChatOpen)
    setIsChatOpen(true);

  };

  const updateUserRole = (role) =>{
    Cookies.set('userRole', role, { expires: 7 });
    setUserRole(role);
    }

  const toggleIsAuthorized = () => {
    const isAuthorizedCookie = Cookies.get('isAuthorized') === 'true';
    if(isAuthorizedCookie)
    {
    
      Cookies.set('isAuthorized', 'false', { expires: 7 });
    }
    else{
     
      Cookies.set('isAuthorized', 'true', { expires: 7 });
    }
  }

  const closeChat = () => {
    setIsChatOpen(false);
  };

  const toggleRegistrationPopup = () => {
    console.log('Toggle reistration Pop up called', showRegistrationRolePopup)
    setShowRegistrationRolePopup(!showRegistrationRolePopup);
  }

  const toggleAuthModal = () => {
    console.log('AuthModal toggled', displayAuthModal)
    setDisplayAuthModal(!displayAuthModal);
  };

  const togglPopup = () => {
    setIsViewPopup(!isViewPopup);
  };

  const updateCallBackUrl = (url) => {
    setCallBackUrl(url);
  }

  const showProfileNavigationCookie =  Cookies.get('showProfileNavigationCookie') === 'true';

  const isAuthorizedCookie = Cookies.get('isAuthorized') === 'true';

  return (
    <Tap4VendorContext.Provider
      value={{
        displaySideMenu,
        showRegistrationRolePopup,
        setShowRegistrationRolePopup,
        selectedRole,
        setSelectedRole,
        toggleSideMenu,
        displayAuthModal,
        toggleAuthModal,
        activeListing,
        setActiveListing,
        pendingListing,
        toggleRegistrationPopup,
        setPendingListing,
        setIsChatOpen,
        isChatOpen,
        openChat,
        closeChat,
        showProfileNavigation,
        setShowProfileNavigation,
        setShowProfileNavigation,
        toggleProfileNavigation,
        isAuthorized,
        setIsAuthorized,
        toggleIsAuthorized,
        userRole, setUserRole,updateUserRole,
        isAuthorizedCookie,
        showProfileNavigationCookie,
        resetUserRole,
        setDisplayAuthModal,
        callBackUrl,
        updateCallBackUrl,
        selectedVendorId,
        setSelectedVendorId,
        togglPopup,
        setIsViewPopup,
        isViewPopup
      }}
    >
      {children}
    </Tap4VendorContext.Provider>
  );
};

export { Tap4VendorProvider, Tap4VendorContext };
