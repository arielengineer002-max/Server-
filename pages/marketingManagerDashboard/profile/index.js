import DashboardNavbar from "../../../components/Dashboard/MarketingManager/DashboardNavbar";
import NavbarThree from "../../../components/_App/NavbarThree";
import MarketingManagerProfileForm from "../../../components/Dashboard/MarketingManager/MarketingManagerProfile";

const MarketManagerProfile = () => {
    return (
        <>
    <DashboardNavbar />

    <div className="main-content d-flex flex-column">
      <NavbarThree />

      {/* <div className="col-lg-12 col-md-12 "> */}
      <MarketingManagerProfileForm/>
    {/* </div> */}
  
{/* 
      <Footer /> */}
    </div>
   
  </>
    )
}
export default MarketManagerProfile;