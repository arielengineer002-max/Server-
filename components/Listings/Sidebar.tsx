import React, { useState } from "react";

interface SidebarProps {
  onFilterChange: (criteria: (prev: any) => any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onFilterChange }) => {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [distance, setDistance] = useState(100);

  const milesToMeters = (miles) => miles * 1609.34;

  // Convert meters to miles for display
  const metersToMiles = (meters) => meters / 1609.34;

  const handleChange = (event) => {
    setDistance(event.target.value);
    requestLocation();
  };

  const requestLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
         // setLocation({ latitude, longitude });
          console.log("Current location:", { latitude, longitude });
        },
        (error) => {
          if (error.code === error.PERMISSION_DENIED) {
            alert("Location access denied. Please enable it in your browser settings.");
          } else {
            alert("Unable to retrieve your location.");
          }
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const handleCheckboxChange = (type: string) => {
    setSelectedTypes((prevSelected) => {
      const updatedSelected = prevSelected.includes(type)
        ? prevSelected.filter((t) => t !== type) 
        : [...prevSelected, type]; 


      onFilterChange((prevCriteria) => ({
        ...prevCriteria,
        vendorTypes: updatedSelected 
      }));

      return updatedSelected;
    });
  };

  return (
    <aside className="listings-widget-area">
      <p className="mb-4">
      <i className="fas fa-filter me-2"></i>Filter by:
</p>

     
      <section className="widget widget_features">

    
        <h4 className="widget-title">Vendor Type</h4>

        <ul>
          {["Farmer", "Retailer", "Wholesaler", "Distributor"].map((type, index) => (
            <li key={index}>
              <input
                id={`categories${index + 1}`}
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={() => handleCheckboxChange(type)}
              />
              <label htmlFor={`categories${index + 1}`}>{type}</label>
            </li>
          ))}
        </ul>
      </section>

     
    </aside>
  );
};

export default Sidebar;
