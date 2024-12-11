import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import axios from 'axios';
import Select from 'react-select';
import { GET_CATEGORIES_ENDPOINT, GET_STATES_CITIES_ENDPOINT, GET_STATES_CITIES_BY_STATE_ENDPOINT } from "../../utils/ApiEndpoint";
import { BASE_URL } from "../../utils/ApiEndpoint";

const VendorListingFilters = ({ onFilterChange }) => {
  const router = useRouter();
  const [product, setProduct] = useState("");
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState(null);
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedStateId, setSelectedStateId] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [distance, setDistance] = useState(""); // Start with blank input
  const [validationMessage, setValidationMessage] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${BASE_URL}${GET_CATEGORIES_ENDPOINT}`);
        setCategories(response.data.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    const fetchStates = async () => {
      try {
        const response = await axios.get(`${BASE_URL}${GET_STATES_CITIES_ENDPOINT}`);
        setStates(response.data.data);
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };

    fetchCategories();
    fetchStates();
    resetFilters();
  }, []);

  const handleStateChange = async (selectedOption) => {
    setSelectedStateId(selectedOption);
    setLocation(null);

    if (selectedOption) {
      try {
        const response = await axios.get(`${BASE_URL}${GET_STATES_CITIES_BY_STATE_ENDPOINT}?stateId=${selectedOption.value}`);
        setCities(response.data.data);
      } catch (error) {
        console.error("Error fetching cities:", error);
      }
    } else {
      setCities([]);
    }
  };

  const handleCityChange = (selectedOption) => {
    setLocation(selectedOption);
    setValidationMessage("");
  };

  const handleDistanceChange = (event) => {
    const value = event.target.value;
    if (value === "" || /^[0-9]*$/.test(value)) {
      setDistance(value); // Allow only numeric values or empty string
    }
  };

  const incrementDistance = () => {
    setDistance((prev) => (prev === "" ? 1 : Number(prev) + 1)); // If it's empty, start at 1
  };

  const decrementDistance = () => {
    if (distance !== "" && Number(distance) > 0) {
      setDistance((prev) => Number(prev) - 1);
    }
  };

  const applyFilters = () => {
    // Validation: Don't select distance meter with state & cities
    if ((selectedStateId || location) && distance !== "") {
      setValidationMessage("Don't select distance meter with state & cities");
      return;
    }

    // Validation: Ensure both state and city are selected, but only show message if one is selected
    if ((selectedStateId && !location) || (!selectedStateId && location)) {
      setValidationMessage("Please select both state and city dropdowns");
      return;
    }

    setValidationMessage("");

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log("Current location:", { latitude, longitude });

          onFilterChange({
            title,
            location: location ? location.label : "",
            categories: selectedCategories.map(category => category.value),
            distance,
            latitude,
            longitude,
          });
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const resetFilters = () => {
    setSelectedStateId(null);
    setLocation(null);
    setSelectedCategories([]);
    setCities([]);
    setTitle("");
    setProduct("");
    setDistance(""); // Reset distance to blank

    onFilterChange({ title: "", location: "", categories: [], distance: 0 });
  };

  const clearShownFilters = () => {
    setShowFilters(false);
  };

  return (
    <div className="page-title-bg py-4">
      <div className="container">
        <h2 className="text-center mb-4">Find Vendors</h2>
        <form onSubmit={(e) => e.preventDefault()} className="mb-3">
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
                <Select
                  className="react-select-container"
                  classNamePrefix="react-select"
                  options={categories.map(cat => ({ value: cat.id, label: cat.name }))}
                  value={selectedCategories}
                  onChange={setSelectedCategories}
                  placeholder="Select Category"
                  isMulti
                />
              </div>
            </div>

            <div className="col-lg-2 col-md-6">
              <div className="submit-btn">
                <button type="submit" className="btn btn-primary w-100" onClick={applyFilters}>Search Now</button>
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

        <div className="d-flex justify-content-center max_w_950">
          {showFilters && (
            <div className="row g-3 mb-3 justify-content-center w-100">
              <div className="col-lg-3 col-md-6 mt-lg-4">
                <div className="form-group">
                  <Select
                    className="react-select-container"
                    classNamePrefix="react-select"
                    options={states.map(state => ({ value: state.id, label: state.name }))}
                    value={selectedStateId}
                    onChange={handleStateChange}
                    placeholder="Select State"
                  />
                </div>
              </div>

              <div className="col-lg-3 col-md-6 mt-lg-4">
                <div className="form-group">
                  <Select
                    className="react-select-container"
                    classNamePrefix="react-select"
                    options={cities.map(city => ({ value: city.name, label: city.name }))}
                    value={location}
                    onChange={handleCityChange}
                    placeholder="Select City"
                  />
                  {validationMessage && (
                    <p className="text-danger mt-1">{validationMessage}</p>
                  )}
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <div className="form-group">
                  <p className="m-0 text-start">
                    Distance
                  </p>
                  <div className="d-flex align-items-center">
                    <button type="button" onClick={decrementDistance} className="btn btn-outline-secondary me-1 h_38">-</button>
                    <input
                      type="text"
                      value={distance}
                      onChange={handleDistanceChange}
                      className="form-control h_38"
                      style={{ width: "80px" }}
                      pattern="[0-9]*"
                      inputMode="numeric"
                    />
                    <button type="button" onClick={incrementDistance} className="btn btn-outline-secondary ms-1 h_38">+</button>
                  </div>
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
