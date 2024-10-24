import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Select from "react-select";
import { City, State } from "country-state-city";

const VendorListingFilters = ({ onFilterChange }) => {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [selectedState, setSelectedState] = useState(null);
  const [filteredCities, setFilteredCities] = useState([]);
  const [states, setStates] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const usStates = State.getStatesOfCountry("US");
    setStates(usStates.map(state => ({
      value: state.isoCode,
      label: state.name,
    })));
  }, []);

  const handleStateChange = (selectedOption) => {
    setSelectedState(selectedOption);
    setLocation("");
    if (selectedOption) {
      const citiesInState = City.getCitiesOfState("US", selectedOption.value);
      setFilteredCities(citiesInState.map(city => ({
        value: city.name,
        label: city.name,
      })));
    } else {
      setFilteredCities([]);
    }
  };

  const handleCityChange = (selectedOption) => {
    setLocation(selectedOption ? selectedOption.value : "");
  };

  const submitHandler = (e) => {
    e.preventDefault();
    onFilterChange({ title, location, category, distance });
  };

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

        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const resetFilters = () => {
    setSelectedState(null);
    setLocation("");
    setCategory("");
    setFilteredCities([]);
    setTitle("");

    setDistance("0.00");

    // Call onFilterChange with empty values to reset the list
    onFilterChange({ title: "", location: "", category: "", distance: 100 });
  };

  const applyFilters = () => {
    onFilterChange({ title, location, category, distance });
    // Keep the filter panel open
  };

  const clearShownFilters = () => {
    // Do not clear the fields; just hide the filter panel
    setShowFilters(false);
  };

  return (
    <div className="page-title-bg py-4">
      <div className="container">
        <h2 className="text-center mb-4">Find Vendors</h2>
        <form onSubmit={submitHandler} className="mb-3">
          <div className="row g-3 align-items-center">
            <div className="col-lg-5 col-md-6">
              <div className="form-group">
                <label>
                  <i className="flaticon-search"></i>
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by Business Name, Product Name"
                  name="title"
                  onChange={(e) => setTitle(e.target.value)}
                  value={title}
                />
              </div>
            </div>

            <div className="col-lg-5 col-md-6 p-0">
              <div className="form-group category-select pagebanner-select-custom">
                <select
                  className="banner-form-select-pagebanner"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Select Category</option>
                  <option>Flowers</option>
                  <option>Arts & Crafts</option>
                  <option>Agri. By-Products</option>
                  <option>Grains/Cereals/Seeds</option>
                  <option>Miscellaneous</option>
                  <option>Vegetables & Herbs</option>
                  <option>Fruit</option>
                  <option>Berries</option>
                  <option>Nuts</option>
                  <option>Ready to Eat Food & Beverages (Concession)</option>
                  <option>Processed Food & Beverage</option>
                  <option>Nursery Stock</option>
                  <option>Protein Foods</option>
                  <option>Dairy</option>
                  <option>Bakery Items</option>
                </select>
              </div>
            </div>

            <div className="col-lg-2 col-md-6">
              <div className="submit-btn">
                <button type="submit" className="btn btn-primary w-100">Search Now</button>
              </div>

            </div>
          </div>
        </form>

        <div className="d-flex justify-content-end mb-3 me-5 mt-4">
          {!showFilters && (
            <button type="button" className="default-btn" onClick={() => setShowFilters(!showFilters)}>
              <i className="fas fa-filter"></i> More Filters
            </button>
          )}
        </div>

        <div className="d-flex justify-content-center">
          {showFilters && (
            <div className="row g-3 mb-3 ms-5">
              <div className="col-lg-3 col-md-6 mt-5 ms-5">
                <div className="form-group">
                  <Select
                    options={states}
                    className="form-control-select"
                    onChange={handleStateChange}
                    placeholder="Select or type state"
                    isClearable
                    value={selectedState}
                  />
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mt-5">
                <div className="form-group">
                  <Select
                    options={filteredCities}
                    className="form-control-select"
                    onChange={handleCityChange}
                    placeholder="Select or type city"
                    isClearable
                    value={filteredCities.find(city => city.value === location) || null}
                  />
                </div>
              </div>



              <div className="col-lg-3 col-md-6">
                <div className="form-group">
                  <p>
                    Distance: {(distance)} miles
                  </p>
                  <input
                    type="range"
                    min={0}
                    max={16093}
                    value={distance}
                    onChange={(e) => handleChange(e)}
                    style={{ width: "100%" }}
                    className="distance-slider"
                  />
                </div>
              </div>

              <div className="d-flex justify-content-end w-100 mt-3">
                <button type="button" className="default-btn me-2" onClick={clearShownFilters}>
                  View Less
                </button>
                <button type="button" className="default-btn me-2" onClick={resetFilters}>
                  Reset All
                </button>
                <button type="button" className="default-btn" onClick={applyFilters}>
                  Apply Filters
                </button>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VendorListingFilters;
