import React, { useState, useContext, useEffect } from "react";
import { Country, State } from "country-state-city";
import { Tap4VendorContext } from "../../contexts";
import { Alert, Spinner } from "react-bootstrap";
import { GeneralPopUp } from "../Common/PopUp";
import { constants } from "../../utils/constants";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { toast } from "react-hot-toast";

//utils
import { handleLogin } from "../../utils/auth";
import axios from "axios";
import catchErrors from "../../utils/catchErrors";
import baseUrl from "../../utils/baseUrl";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import { userLogin } from "../../apiClients/auth/authApiClient";
import { registerVendor } from "../../apiClients/auth/authApiClient";
import { registerMarketingManager } from "../../apiClients/auth/authApiClient";
import { generateResetCode } from "../../apiClients/auth/authApiClient";
import { authenticatedManager, authenticatedVendor, loginUser } from "../../utils/commonData";
import { useRouter } from "next/navigation";
import { Roles } from "../../utils/allowedRoles";
import Cookies from 'js-cookie';

//auth state
const INITIAL_VENDOR = {
  businessName: "",
  email: "",

  primaryContactName: "",

};

const INITIAL_MANAGER = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  primaryContactNumber: "",
  primaryContactEmail: "",
  organization: "",
  website: "",
  phoneNumber: "",
  country: "United States",
  primaryContactAddress: "",
  city: "",
  state: "",
  postalCode: ""
}

const INITIAL_UPDATE_PASSWORD = {
  resetCode: "",
  newPassword: "",
  confirmNewPassword: ""
}

const INITIAL_AUTH_STATE = {
  email: "",
  password: "",
};



const AuthModal = () => {
  const router = useRouter()

  //context value
  const { displayAuthModal, toggleAuthModal, setUserRole, toggleProfileNavigation, isAuthorized, toggleIsAuthorized,
    showRegistrationRolePopup, selectedRole, setSelectedRole, toggleRegistrationPopup, updateUserRole,
    callBackUrl
  } = useContext(Tap4VendorContext);


  //auth
  const [user, setUser] = useState(INITIAL_VENDOR);
  const [manager, setManager] = useState(INITIAL_MANAGER);
  const [authUser, setAuthUser] = useState(INITIAL_AUTH_STATE);
  const [updatePassword, setUpdatePassword] = useState(INITIAL_UPDATE_PASSWORD);
  const [registerError, setRegisterError] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);
  const [registerResponse, setRegisterResponse] = useState(false);
  const [display, setDisplay] = useState(false);
  const onDismiss = () => setError(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [validationError, setValidationError] = useState(null);
  const [states, setStates] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [showResetPasswordMail, setShowResetPasswordMail] = useState(false);
  const [showUpdatePassword, setShowUpdatePassword] = useState(false);


  const toggleResetPassword = () => {
    if (!showResetPasswordMail) {
      setShowResetPasswordMail(true);
      console.log('showResetPassword', showResetPasswordMail)
    }
  }



  const getResetCode = async (e) => {
    e.preventDefault();
    let email;
    ({ email } = authUser);

    try {
      setLoading(true);

      const response = await generateResetCode(email);


      if (!response) {
        toast.error("An error occurred. Please try again.");
      }
      else if (response.status === 'success') {
        setShowUpdatePassword(true);
      }

      setLoading(false);


      setDisplay(true);

      // toggleAuthModal();
    } catch (error) {
      console.log("Error")
      toast.error("An error occurred. Please try again.");
      window.setTimeout(() => {
        setRegisterError("");
      }, 10000);
    } finally {
      setLoading(false);
    }

  }

  useEffect(() => {
    const statesList = State.getStatesOfCountry("US"); // US ISO code
    setStates(statesList);
  }, []);

  // Handle state change
  const handleStateChange = (event) => {
    console.log('state change called')
    setSelectedState(event.target.value);
  };

  //register handling

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleUpdatePasswordChange = (e) => {
    const { name, value } = e.target;
    setUpdatePassword((prevState) => ({ ...prevState, [name]: value }));
  }

  const handleMarketManagerChange = (e) => {
    const { name, value } = e.target;
    setManager((prevState) => ({ ...prevState, [name]: value }));
  }

  const handleAuthClosing = () => {
    toggleAuthModal();
    if (!showRegistrationRolePopup) {
      toggleRegistrationPopup();
    }
  }

  const validatePassword = (password) => {
    const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.{8,})/;
    return regex.test(password);
  };

  const handleRegisterTabClick = () => {
    setSelectedRole(null);
    console.log('Registration Habdling')
    console.log('ShowRegistrationPopUp', showRegistrationRolePopup)
    console.log('selected role', selectedRole)
    if (!showRegistrationRolePopup) {
      toggleRegistrationPopup();

    }
  };

  const handleLoginTabClick = () => {
    if (showRegistrationRolePopup) {
      toggleRegistrationPopup();

    }
  }

  const handleRoleSelect = (role) => {
    toggleRegistrationPopup();
    setSelectedRole(role);
    console.log('selected role', selectedRole)
  };

  const handleUpdatePassword = async (e) => {
    try {
      const payload = [...updatePassword];
      const response = await updatePassword(updatePassword);
    }
    catch (error) {
      toast.error("Unable to verify the rest code.")
    }

  }

  const handleSubmit = async (e) => {
    console.log('registering')
    console.log('manager', manager)
    e.preventDefault();
    let password;
    let confirmPassword;

    if (selectedRole === constants.vendorRole) {
      ({ password, confirmPassword } = user);
    } else if (selectedRole === constants.marketingManagerRole) {

      ({ password, confirmPassword } = manager);
    }

    if (!validatePassword(password)) {
      setValidationError("Password must be at least 8 characters long, include at least one uppercase letter and one special character.");
      return;
    }

    if (password !== confirmPassword) {
      setValidationError("Passwords do not match.");
      return;
    }

    setValidationError("");

    try {
      setLoading(true);


      if (selectedRole === constants.vendorRole) {
        const payload = { ...user };
        const response = await registerVendor(payload)
      }
      if (selectedRole === constants.marketingManagerRole) {
        const payload = { ...manager };
        const response = await registerMarketingManager(payload)
      }


      //handleLogin(response.data);
      setLoading(false);

      setRegisterResponse(response.data);

      setDisplay(true);

      toggleAuthModal();
    } catch (error) {
      catchErrors(error, setRegisterError);
      toast.error("An error occurred. Please try again.");
      window.setTimeout(() => {
        setRegisterError("");
      }, 10000);
    } finally {
      setLoading(false);
    }
  };

  //authentication handling

  const handleAuthChange = (e) => {
    const { name, value } = e.target;
    setAuthUser((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    // try {
    //   setLoading(true);
    //   const url = `${baseUrl}/api/v1/auth/signin`;
    //   const payload = { ...authUser };
    //   const response = await userLogin(payload);
    //   handleLogin(response.data);
    //   setLoading(false);
    //   toggleAuthModal();
    // } catch (error) {
    //   catchErrors(error, setLoginError);

    //   window.setTimeout(() => {
    //     setLoginError("");
    //   }, 10000);
    // } finally {
    //   setLoading(false);
    // }showRegistrationRolePopup
    setLoading(true);
    //const payload = { ...user };
    const payload = { ...authUser };
    try {
      //  const response = await userLogin(payload)

      if (payload.email === authenticatedManager.email && payload.password === authenticatedManager.password) {
        setUserRole(Roles.Manager);
        updateUserRole(Roles.Manager);
        Cookies.set('isAuthorized', 'false');
        const showProfileNavigation = Cookies.get('showProfileNavigationCookie') === 'true';
        console.log('profileNavInAuthModal', showProfileNavigation)

        if (!isAuthorized) {
          toggleIsAuthorized();
        }

        if (!showProfileNavigation) {
          toggleProfileNavigation();
        }
        setLoading(true); // Show the loader
        if (displayAuthModal) {
          toggleAuthModal();
        }
        console.log("CAllBAckUrl", callBackUrl)
        // setTimeout(() => {
        //   setLoading(false); // Hide the loader after 4 seconds
        if (callBackUrl.trim() === "") {

          router.push("/vendorDetails/?1");
        }
        else {
          router.push(callBackUrl);
        }


      }
      else if (payload.email === authenticatedVendor.email && payload.password === authenticatedVendor.password) {
        setUserRole(Roles.VENDOR);
        updateUserRole(Roles.VENDOR);
        Cookies.set('isAuthorized', 'false');
        const showProfileNavigation = Cookies.get('showProfileNavigationCookie') === 'true';
        console.log('profileNavInAuthModal', showProfileNavigation)
        if (!isAuthorized) {
          toggleIsAuthorized();
        }
        if (!showProfileNavigation) {
          toggleProfileNavigation();
        }
        setLoading(true); // Show the loader

        if (displayAuthModal) {
          toggleAuthModal();
        }
        // console.log('updatedCallbackUrl', callBackUrl)
        // if (callBackUrl) {
        //   router.push(callBackUrl);
        // }
        // else {
          router.push("/dashboard/profile");
        // }

      }
      else {
        toast.error("Invalid Credentials");
      }

      // const showProfileNavigation = Cookies.get('showProfileNavigationCookie') === 'true';
      // console.log('profileNavInAuthModal', showProfileNavigation)

      // if(!showProfileNavigation){
      //   toggleProfileNavigation();
      // }
      // setLoading(true); // Show the loader

      // setTimeout(() => {
      //   setLoading(false); // Hide the loader after 4 seconds
      // router.push("/vendorDetails/?1");
      // }, 4000);
      // setLoading(false);

      // setRegisterResponse(response.data);

      // setDisplay(true);




      // handleLogin(response.data);

      // setLoading(false);

      // setRegisterResponse(response.data);

      setDisplay(true);

      // setUser(INITIAL_VENDOR);
      //toggleAuthModal();
    } catch (error) {
      catchErrors(error, setRegisterError);
      toast.error("An error occurred. Please try again.");
      window.setTimeout(() => {
        setRegisterError("");
      }, 10000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        className={
          displayAuthModal
            ? "modal loginRegisterModal show"
            : "modal loginRegisterModal"
        }
        id="loginRegisterModal"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <Tabs>
              <button type="button" className="close" onClick={handleAuthClosing}>
                <i className="bx bx-x"></i>
              </button>

              <ul className="nav nav-tabs" id="myTab">
                <TabList>
                  <Tab className="nav-item">
                    <a className="nav-link" id="login-tab" onClick={handleLoginTabClick}>
                      Login
                    </a>
                  </Tab>
                  <Tab className="nav-item">
                    <a className="nav-link" id="register-tab" onClick={handleRegisterTabClick}>
                      Register
                    </a>
                  </Tab>
                </TabList>
              </ul>

              <div className="tab-content" id="myTabContent">
                <TabPanel>
                  <div className="tab-pane" id="login">
                    <div className="miran-login">
                      {showResetPasswordMail ? (
                        <div className="login-with-account">
                          {loginError && (
                            <Alert variant="danger" show={true} onClose={onDismiss}>
                              {loginError}
                            </Alert>
                          )}
                          <div className="back-arrow" onClick={() => setShowResetPasswordMail(false)}>
                            ←
                          </div>
                          <form onSubmit={getResetCode}>
                            <div className="form-group">
                              <input
                                type="email"
                                className="form-control"
                                placeholder="Please enter your email"
                                name="email"
                                value={authUser.email}
                                onChange={handleAuthChange}
                              />
                            </div>
                            <button type="submit">
                              Send Reset Code{" "}
                              {loading && (
                                <Spinner
                                  color="success"
                                  className="product-spinner"
                                  animation="border"
                                  size="sm"
                                />
                              )}
                            </button>
                          </form>
                        </div>
                      ) : showUpdatePassword ? (
                        <div className="login-with-account">
                          {loginError && (
                            <Alert variant="danger" show={true} onClose={onDismiss}>
                              {loginError}
                            </Alert>
                          )}
                          <form onSubmit={handleUpdatePassword}>
                            <div className="form-group">
                              <input
                                type="text"
                                placeholder="Enter reset code"
                                className="form-control"
                                name="resetCode"
                                onChange={handleUpdatePasswordChange}
                              />
                            </div>
                            <div className="form-group">
                              <input
                                type="password"
                                placeholder="New Password"
                                className="form-control"
                                name="newPassword"
                                onChange={handleUpdatePasswordChange}
                              />
                            </div>
                            <div className="form-group">
                              <input
                                type="password"
                                placeholder="Confirm New Password"
                                className="form-control"
                                name="confirmNewPassword"
                                onChange={handleUpdatePasswordChange}
                              />
                            </div>
                            <button type="submit">
                              Update Password{" "}
                              {loading && (
                                <Spinner
                                  color="success"
                                  className="product-spinner"
                                  animation="border"
                                  size="sm"
                                />
                              )}
                            </button>
                          </form>
                        </div>
                      ) : (
                        <div className="login-with-account">
                          {loginError && (
                            <Alert variant="danger" show={true} onClose={onDismiss}>
                              {loginError}
                            </Alert>
                          )}
                          <form onSubmit={handleAuthSubmit}>
                            <div className="form-group">
                              <input
                                type="email"
                                className="form-control"
                                placeholder="Email"
                                name="email"
                                onChange={handleAuthChange}
                              />
                            </div>
                            <div className="form-group password-container">
                              <input
                                type={passwordVisible ? "text" : "password"}
                                placeholder="Password"
                                className="form-control"
                                name="password"
                                onChange={handleAuthChange}

                              />
                              <span className="password-icon" onClick={() => setPasswordVisible(!passwordVisible)}>
                                <FontAwesomeIcon icon={passwordVisible ? faEye : faEyeSlash} />
                              </span>
                              {validationError && <span>{validationError}</span>}
                            </div>
                            <button type="submit">
                              Login Now{" "}
                              {loading && (
                                <Spinner
                                  color="success"
                                  className="product-spinner"
                                  animation="border"
                                  size="sm"
                                />
                              )}
                            </button>
                          </form>
                          <span className="dont-account">
                            Forgot Password? <a href="#" onClick={toggleResetPassword}>Reset Now</a>
                          </span>
                          {/* <span className="dont-account">
            Want to update your password? <a href="#" onClick={() => setShowUpdatePassword(true)}>Update Now</a>
          </span> */}
                        </div>
                      )}
                    </div>
                  </div>
                </TabPanel>



                <TabPanel>
                  {showRegistrationRolePopup ? (
                    <GeneralPopUp

                      buttons={[
                        { label: "Vendor", onClick: () => handleRoleSelect(constants.vendorRole), className: "btn-vendor" },
                        { label: "Market Manager", onClick: () => handleRoleSelect(constants.marketingManagerRole), className: "btn-manager" }
                      ]}
                    // onClose={toggleRegistrationPopup}
                    />
                  ) : selectedRole ? (
                    <div className="tab-pane" id="register">
                      <div className="miran-register">
                        <div className="register-with-account">
                          {/* <span>Register with</span>
                            <ul>
                                <li>
                                    <a href="#" className="facebook">
                                        <i className="bx bxl-facebook"></i> Facebook
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="twitter">
                                        <i className="bx bxl-twitter"></i> Twitter
                                    </a>
                                </li>
                            </ul> */}
                        </div>
                        {/* <span className="sub-title">
                            <span>Register as vendor</span>
                        </span> */}
                        {registerError && (
                          <Alert variant="danger" onClose={() => { /* Handle dismiss */ }}>
                            {registerError}
                          </Alert>
                        )}
                        <form onSubmit={handleSubmit}>
                          {selectedRole === constants.vendorRole ? (
                            // Vendor registration form
                            <>
                              <span className="sub-title">
                                <span>Register as vendor</span>
                              </span>
                              <div className="form-group">
                                <input
                                  type="text"
                                  placeholder="Business Name"
                                  className="form-control"
                                  name="businessName"
                                  //value={user.businessName}
                                  onChange={handleChange}
                                />
                              </div>
                              <div className="form-group">
                                <input
                                  type="email"
                                  placeholder="Email"
                                  className="form-control"
                                  name="email"
                                  //  value={user.email}
                                  onChange={handleChange}
                                />
                              </div>
                              <div className="form-group">
                                <input
                                  type="text"
                                  placeholder="Primary Contact Name"
                                  className="form-control"
                                  name="primaryContactName"
                                  //value={user.primaryContactName}
                                  onChange={handleChange}
                                />
                              </div>

                              <div className="form-group password-container">
                                <input
                                  type={passwordVisible ? "text" : "password"}
                                  placeholder="Password"
                                  className="form-control"
                                  name="password"
                                  //   value={user.password}
                                  onChange={handleChange}
                                />
                                <span className="password-icon" onClick={() => setPasswordVisible(!passwordVisible)}>
                                  <FontAwesomeIcon icon={passwordVisible ? faEye : faEyeSlash} />
                                </span>
                                <span className="validationError">{validationError}</span>

                              </div>

                              <div className="form-group password-container">
                                <input
                                  type={confirmPasswordVisible ? "text" : "password"}
                                  placeholder="Confirm Password"
                                  className="form-control"
                                  name="confirmPassword"
                                  // value={user.confirmPassword}
                                  onChange={handleChange}
                                />
                                <span className="password-icon" onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}>
                                  <FontAwesomeIcon icon={confirmPasswordVisible ? faEye : faEyeSlash} />
                                </span>

                              </div>
                            </>
                          ) : selectedRole === constants.marketingManagerRole ? (
                            // Market Manager registration form
                            <>
                              <span className="sub-title">
                                <span>Register as market manager</span>
                              </span>
                              <div className="form-group">
                                <input
                                  type="text"
                                  placeholder="First Name"
                                  className="form-control"
                                  name="firstName"
                                  //value={user.firstName}
                                  onChange={handleMarketManagerChange}
                                />
                              </div>
                              <div className="form-group">
                                <input
                                  type="text"
                                  placeholder="Last Name"
                                  className="form-control"
                                  name="lastName"
                                  //value={user.lastName}
                                  onChange={handleMarketManagerChange}
                                />
                              </div>
                              <div className="form-group">
                                <input
                                  type="text"
                                  placeholder="Primary Contact Number"
                                  className="form-control"
                                  name="primaryContactNumber"
                                  //  value={user.primaryContactNumber}
                                  onChange={handleMarketManagerChange}
                                />
                              </div>
                              <div className="form-group">
                                <input
                                  type="email"
                                  placeholder="Primary Contact Email"
                                  className="form-control"
                                  name="primaryContactEmail"
                                  //  value={user.primaryContactEmail}
                                  onChange={handleMarketManagerChange}
                                />
                              </div>
                              <div className="form-group">
                                <input
                                  type="email"
                                  placeholder="Email"
                                  className="form-control"
                                  name="email"
                                  //  value={user.email}
                                  onChange={handleMarketManagerChange}
                                />
                              </div>

                              <div className="form-group password-container">
                                <input
                                  type={passwordVisible ? "text" : "password"}
                                  placeholder="Password"
                                  className="form-control"
                                  name="password"
                                  //   value={user.password}
                                  onChange={handleMarketManagerChange}
                                />
                                <span className="password-icon" onClick={() => setPasswordVisible(!passwordVisible)}>
                                  <FontAwesomeIcon icon={passwordVisible ? faEye : faEyeSlash} />
                                </span>
                                <span className="validationError">{validationError}</span>

                              </div>

                              <div className="form-group password-container">
                                <input
                                  type={confirmPasswordVisible ? "text" : "password"}
                                  placeholder="Confirm Password"
                                  className="form-control"
                                  name="confirmPassword"
                                  // value={user.confirmPassword}
                                  onChange={handleMarketManagerChange}
                                />
                                <span className="password-icon" onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)}>
                                  <FontAwesomeIcon icon={confirmPasswordVisible ? faEye : faEyeSlash} />
                                </span>

                              </div>
                              <div className="form-group">
                                <input
                                  type="text"
                                  placeholder="Organization"
                                  className="form-control"
                                  name="organization"
                                  //value={user.organization}
                                  onChange={handleMarketManagerChange}
                                />
                              </div>
                              <div className="form-group">
                                <input
                                  type="text"
                                  placeholder="Website"
                                  className="form-control"
                                  name="website"
                                  // value={user.website}
                                  onChange={handleMarketManagerChange}
                                />
                              </div>
                              <div className="form-group">
                                <input
                                  type="text"
                                  placeholder="Phone Number"
                                  className="form-control"
                                  name="phoneNumber"
                                  // value={user.phoneNumber}
                                  onChange={handleMarketManagerChange}
                                />
                              </div>
                              <div className="form-group">
                                <input
                                  type="text"
                                  placeholder="Primary Contact Address"
                                  className="form-control"
                                  name="primaryContactAddress"
                                  //  value={user.primaryContactAddress}
                                  onChange={handleMarketManagerChange}
                                />
                              </div>
                              <div className="form-group">
                                <input
                                  type="text"
                                  value="United States"
                                  readOnly
                                  className="form-control"
                                />
                              </div>

                              {/* State Dropdown */}
                              <div className="form-group">
                                <select
                                  name="state"
                                  value={selectedState}
                                  onChange={(e) => {
                                    handleStateChange(e);
                                    handleMarketManagerChange(e)
                                  }}
                                  className="form-control"
                                  required
                                >
                                  <option value="">Select State</option>
                                  {states.map((state) => (
                                    <option key={state.isoCode} value={state.name}>
                                      {state.name}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div className="form-group">
                                <input
                                  type="text"
                                  placeholder="City"
                                  className="form-control"
                                  name="city"
                                  // value={user.city}
                                  onChange={handleMarketManagerChange}
                                />
                              </div>
                              <div className="form-group">
                                <input
                                  type="text"
                                  placeholder="Zip/Postal Code"
                                  className="form-control"
                                  name="postalCode"
                                  // value={user.postalCode}
                                  onChange={handleMarketManagerChange}
                                />
                              </div>
                            </>
                          ) : null}




                          <button type="submit">
                            Register Now{" "}
                            {loading && (
                              <Spinner
                                color="success"
                                className="product-spinner"
                                animation="border"
                                size="sm"
                              />
                            )}
                          </button>
                        </form>

                      </div>
                    </div>
                  ) : null}
                </TabPanel>
              </div>
            </Tabs>
          </div>
        </div>
      </div>

    </>
  );
};

export default AuthModal;
