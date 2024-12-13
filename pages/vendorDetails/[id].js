import React, { useContext, useEffect, useState } from "react";
import Navbar from "../../components/_App/Navbar";
import Footer from "../../components/_App/Footer";
import VendorDetailsComponent from "../../components/VendorDetails/VendorDetails";
import { withAuth } from "../../components/Hoc/Auth";
import { Roles } from "../../utils/allowedRoles";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import { Tap4VendorContext } from "../../contexts";
import { AppRoutes } from "../../utils/appRoutes";

const VendorDetailsPage = ({ isAuthorized, isValidRole }) => {
  const router = useRouter();
  console.log(router,"test router"); 
  
  const { displayAuthModal, toggleAuthModal, updateCallBackUrl } = useContext(Tap4VendorContext);
  const [loading, setLoading] = useState(true);

  /* useEffect(() => {
    console.log('isValidRole in details', isValidRole);
    console.log('isAuthorized in details', isAuthorized);

    if (loading) {
      setLoading(false);
      return;
    }

    if (!isAuthorized) {
      toast.error("Please login to continue.");
      if (!displayAuthModal) {
        toggleAuthModal();
      }
      updateCallBackUrl(AppRoutes.vendorDetails);
      router.push("/");


    } else if (isAuthorized && !isValidRole) {
      toast.error("Please login or register as a market manager.");
      if (!displayAuthModal) {
        toggleAuthModal();
      }
      updateCallBackUrl(AppRoutes.vendorDetails);
      router.push("/");

    }
  }, [isAuthorized, isValidRole, loading]); */

  // Return null if not authorized or loading
  // if (loading || !isAuthorized || !isValidRole) {
  //   return null;
  // }

  return (
    <>
      <Navbar />
      <VendorDetailsComponent />
      <Footer bgColor="bg-f5f5f5" />
    </>
  );
};
export default VendorDetailsPage
// export default withAuth(VendorDetailsPage, [Roles.Manager]);
