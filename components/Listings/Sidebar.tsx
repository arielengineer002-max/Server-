import React, { useState, useEffect } from "react";

interface SidebarProps {
  onFilterChange: (criteria: (prev: any) => any) => void;
}

interface VendorType {
  id: string;
  name: string;
}

const Sidebar: React.FC<SidebarProps> = ({ onFilterChange }) => {
  const [vendorTypes, setVendorTypes] = useState<VendorType[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [distance, setDistance] = useState<number>(100);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVendorTypes = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("https://stg-tap4vendor.azurewebsites.net/api/v1/Global/getVendorType");
        if (!response.ok) {
          throw new Error("Failed to fetch vendor types");
        }

        const result = await response.json();
        console.log("API response data:", result);

        if (result.responseMessage.isSuccessStatusCode) {
          setVendorTypes(result.data.map((vendor: any) => ({ id: vendor.id, name: vendor.name })));
        } else {
          throw new Error(result.responseMessage.reasonPhrase);
        }
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVendorTypes();
  }, []);

  const milesToMeters = (miles: number) => miles * 1609.34;

  const metersToMiles = (meters: number) => meters / 1609.34;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(event.target.value);
    setDistance(value);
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

  const handleCheckboxChange = (typeId: string) => {
    setSelectedTypes((prevSelected) => {
      const updatedSelected = prevSelected.includes(typeId)
        ? prevSelected.filter((id) => id !== typeId)
        : [...prevSelected, typeId];

      onFilterChange((prevCriteria) => ({
        ...prevCriteria,
        vendorTypeIds: updatedSelected,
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
        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}
        {!loading && !error && (
          <ul>
            {vendorTypes.map((type) => (
              <li key={type.id}>
                <input
                  id={`categories${type.id}`}
                  type="checkbox"
                  checked={selectedTypes.includes(type.id)}
                  onChange={() => handleCheckboxChange(type.id)}
                />
                <label htmlFor={`categories${type.id}`}>{type.name}</label>
              </li>
            ))}
          </ul>
        )}
      </section>
    </aside>
  );
};

export default Sidebar;
