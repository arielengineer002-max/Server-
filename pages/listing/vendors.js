
import VendorListingFilters from "../../components/Common/VendorListingFilters";
import Footer from "../../components/_App/Footer";
import VendorsListing from "../../components/Listings/VendorsListing";
import Navbar from "../../components/_App/Navbar";
import { useState, useEffect, useContext} from "react";
import { Tap4VendorContext } from "../../contexts";

const VerticalListingsLeftSidebar = () => {

  const {  showProfileNavigation, toggleProfileNavigation } = useContext(Tap4VendorContext);


  const [filterCriteria, setFilterCriteria] = useState({
    title: "",
    location: "",
    getState:"",
    category: "Select Category",
    vendorTypes: []
  });

  const handleFilterChange = (newCriteria) => {
    setFilterCriteria(newCriteria);
    // console.log(newCriteria,"test ")
  };
//   useEffect(() => {
//     console.log('Show Navi', showProfileNavigation)
//     if (!showProfileNavigation) {
//         toggleProfileNavigation();
//     }
// }, []); 



  return (
    <>
      <Navbar />

      <VendorListingFilters  onFilterChange={handleFilterChange}/>

      <VendorsListing 
  filterCriteria={filterCriteria} 
  onFilterChange={handleFilterChange} 
/>


      <Footer bgColor="bg-f5f5f5" />
    </>
  );
};

export default VerticalListingsLeftSidebar;
