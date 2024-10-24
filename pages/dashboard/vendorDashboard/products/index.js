import ProfileDetailsForm from "../../../../components/Dashboard/Profile/ProfileDetailsForm";
import ChangePasswordForm from "../../../../components/Dashboard/Profile/ChangePasswordForm";
import DashboardNavbar from "../../../../components/Dashboard/DashboardNavbar";
import NavbarThree from "../../../../components/_App/NavbarThree";
import ProductList from "../../../../components/Dashboard/Vendor/ProductList";

const ProfileSettings = () => {
return (

    <>
    <DashboardNavbar />

    <div className="main-content d-flex flex-column">
      <NavbarThree />

      <div className="row">
    
      <ProductList/>
    
  </div>
{/* 
      <Footer /> */}
    </div>
  </>
   
)
}

export default ProfileSettings
