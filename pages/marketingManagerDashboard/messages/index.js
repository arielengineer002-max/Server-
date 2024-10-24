import DashboardNavbar from "../../../components/Dashboard/MarketingManager/DashboardNavbar";
import NavbarThree from "../../../components/_App/NavbarThree";
import ChatContent from "../../../components/Dashboard/Chat/ChatContent";

const AddProduct = () => {
return (

    <>
    <DashboardNavbar />

    <div className="main-content d-flex flex-column">
      <NavbarThree />

      {/* <div className="col-lg-12 col-md-12 "> */}
      <ChatContent/>
    {/* </div> */}
  
{/* 
      <Footer /> */}
    </div>
   
  </>
   
)
}

export default AddProduct
