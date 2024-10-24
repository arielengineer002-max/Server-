import DashboardNavbar from "../../../components/Dashboard/MarketingManager/DashboardNavbar";
import NavbarThree from "../../../components/_App/NavbarThree";
import Favorites from "../../../components/Dashboard/MarketingManager/Favorites.js";

const AddProduct = () => {
return (

    <>
    <DashboardNavbar />

    <div className="main-content d-flex flex-column">
      <NavbarThree />

      {/* <div className="col-lg-12 col-md-12 "> */}
      <Favorites/>
    {/* </div> */}
  
{/* 
      <Footer /> */}
    </div>
   
  </>
   
)
}

export default AddProduct
