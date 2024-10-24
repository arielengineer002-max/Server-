import ProfileDetailsForm from "../../../../components/Dashboard/Profile/ProfileDetailsForm";
import ChangePasswordForm from "../../../../components/Dashboard/Profile/ChangePasswordForm";
import DashboardNavbar from "../../../../components/Dashboard/DashboardNavbar";
import NavbarThree from "../../../../components/_App/NavbarThree";
import ProductForm from "../../../../components/Dashboard/Vendor/AddProduct";

const AddProduct = () => {
return (

    <>
    <DashboardNavbar />

    <div className="main-content d-flex flex-column">
      <NavbarThree />

      <div className="col-lg-12 col-md-12">
      <ProductForm/>
    </div>
  
{/* 
      <Footer /> */}
    </div>
   
  </>
   
)
}

export default AddProduct
