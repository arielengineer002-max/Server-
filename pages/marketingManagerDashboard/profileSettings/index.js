import ProfileDetailsForm from "../../../components/Dashboard/MarketingManager/MarketManagerProfileDetailsForm";
import ChangePasswordForm from "../../../components/Dashboard/Profile/ChangePasswordForm";
import DashboardNavbar from "../../../components/Dashboard/MarketingManager/DashboardNavbar";
import NavbarThree from "../../../components/_App/NavbarThree";

const ProfileSettings = () => {
return (

    <>
    <DashboardNavbar />

    <div className="main-content d-flex flex-column">
      <NavbarThree />

      <div className="row">
    <div className="col-lg-6 col-md-12">
      <ProfileDetailsForm />
    </div>

    <div className="col-lg-6 col-md-12">
      <ChangePasswordForm />
    </div>
  </div>
{/* 
      <Footer /> */}
    </div>
  </>
   
)
}

export default ProfileSettings
