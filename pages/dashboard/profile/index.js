import Link from "next/link";
import NavbarTwo from "../../../components/_App/NavbarTwo";
import DashboardNavbar from "../../../components/Dashboard/DashboardNavbar";
import ProfileArea from "../../../components/Dashboard/Profile/ProfileArea";
import Footer from "../../../components/Dashboard/Footer";
import NavbarThree from "../../../components/_App/NavbarThree";
import { useRouter } from "next/router";
import { useState, useContext, useEffect } from "react";
import BusinessInfoForm from "../../../components/Dashboard/Vendor/CompanyInfo";
import CompantInfoForm from "../../../components/Dashboard/Vendor/VendorCompanyInfo";
import AddressInfoForm from "../../../components/Dashboard/Vendor/VendorAddresses";
import { withAuth } from "../../../components/Hoc/Auth";
import { Roles } from "../../../utils/allowedRoles";
import { Tap4VendorContext } from "../../../contexts";
import toast from "react-hot-toast";

const avatar = "../images/avatar.png";

const Profile = ({isAuthorized, isValidRole}) => {
  const router= useRouter();
  const { displayAuthModal, toggleAuthModal, userRole } = useContext(Tap4VendorContext);
  const [formToShow, setFormToShow] = useState("companyInfo");
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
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
      router.push("/");
    } else if (isAuthorized && !isValidRole) {
      toast.error("Please login or register as a vendor.");
      if (!displayAuthModal) {
        toggleAuthModal();
      }
      router.push("/");
    }
  }, [isAuthorized, isValidRole, loading]); 

  // Return null if not authorized or loading
  if (loading || !isAuthorized || !isValidRole) {
    return null;
  }

  const renderContent = () => {

    console.log('renderContent')
    switch (formToShow) {
      case 'businessInfo':
        return <BusinessInfoForm />;
        case 'companyInfo':
          return <CompantInfoForm />;
          case 'addressInfo':
            return <AddressInfoForm />;
      default:
        return ;
    }
  };

  return (
    <>
      <DashboardNavbar />

      <div className="main-content d-flex flex-column">
        <NavbarThree />

        <div className="breadcrumb-area">
          <h1>My Profile</h1>
          <ol className="breadcrumb">
            <li className="item">
              <Link href="/dashboard">Home</Link>
            </li>
            <li className="item">
              <Link href="/dashboard">Dashboard</Link>
            </li>
            <li className="item">My Profile</li>
          </ol>
        </div>
        

        <div >
          {/* <p>Make any changes to your profile and click on Save</p> */}
          <ol className="profile-forms">
         
  <li className={`item ${formToShow === "companyInfo" ? "active" : ""}`} style={{ marginRight: '15px',
    backgroundColor: formToShow === "companyInfo" ? '#05696B' : 'white' }}>
  <span onClick={() => setFormToShow("companyInfo")}>Company Information</span>
  </li>
  <li className={`item ${formToShow === "businessInfo" ? "active" : ""}`} style={{ marginRight: '15px',
    backgroundColor: formToShow === "businessInfo" ? '#05696B' : 'white' }}>
          <span onClick={() => setFormToShow("businessInfo")}>Business Information</span>
  </li>
  {/* <li className={`item ${formToShow === "contactInfo" ? "active" : ""}`} style={{ marginRight: '15px' }}>
  <span onClick={() => setFormToShow("contactInfo")}>Contacts</span>
  </li> */}
  <li className={`item ${formToShow === "addressInfo" ? "active" : ""}`} style = {{
    
    backgroundColor: formToShow === "addressInfo" ? '#05696B' : 'white'
  }}>
  <span onClick={() => setFormToShow("addressInfo")}>Addresses</span>
  </li>
          </ol>
          
        </div>
      
        <div className="profile-components">
        {renderContent()}
        </div>
      </div>
     
       
    </>
  );
};

export default withAuth(Profile, [Roles.VENDOR]);
