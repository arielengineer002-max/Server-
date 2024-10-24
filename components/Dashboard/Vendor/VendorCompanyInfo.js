import React, { useState } from 'react';

const CompanyInfoForm = ({ handleSubmit }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    loginEmail: '',
    alternateEmail: '',
    businessPhone: '',
    mobilePhone: '',
    fax: '',
    website: '',
    twitterHandle: '',
    instagramProfile: '',
    linkedInProfile: '',
    facebookProfile: '',
    licenses: null,
    permission: false,
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.companyName) newErrors.companyName = 'Company Name is required';
    if (!formData.loginEmail) newErrors.loginEmail = 'Login Email is required';
    if (!formData.alternateEmail) newErrors.alternateEmail = 'Alternate Email is required';
    if (!formData.businessPhone) newErrors.businessPhone = 'Business Phone is required';
    return newErrors;
  };

  const handleChange = (e) => {
   
    const { name, value, type, checked } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleValidations = () => {
    const validationErrors = validateForm();
    console.log('Validation errors', validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
    }
  }

  const handleFormSubmit = (e) => {
    console.log('submit')
    e.preventDefault();
   // setIsSubmitted(true); // Set to true when user clicks "Save"
    // const validationErrors = validateForm();
    // console.log('Validation errors', validationErrors)
    // if (Object.keys(validationErrors).length > 0) {
    //   setErrors(validationErrors);
    // } else {
    //   setErrors({});
    //   handleSubmit(formData); // Pass the form data to the parent component
    // }
    handleSubmit(formData);
  };

  return (
    <form onSubmit={handleFormSubmit} className="company-info-form">
      <div className="form-group">
        <label><p>Company Name*:</p></label>
        <input
          type="text"
          className='form-control'
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          required
        />
        { errors.companyName ? (<span className="error-message">{errors.companyName}</span>) : ""}
      </div>

      <div className="form-group">
        <label><p>Login Email*:</p></label>
        <input
          type="email"
           className='form-control'
          name="loginEmail"
          value={formData.loginEmail}
          onChange={handleChange}
          required
        />
        { errors.loginEmail ?(<span className="error-message">{errors.loginEmail}</span>):""}
      </div>

      <div className="form-group">
        <label><p>Alternate Email*:</p></label>
        <input
          type="email"
           className='form-control'
          name="alternateEmail"
          value={formData.alternateEmail}
          onChange={handleChange}
          required
        />
        {errors.alternateEmail && <span className="error-message">{errors.alternateEmail}</span>}
      </div>

      <div className="form-group">
        <label><p>Business Phone*:</p></label>
        <input
          type="text"
           className='form-control'
          name="businessPhone"
          value={formData.businessPhone}
          onChange={handleChange}
          required
        />
        { errors.businessPhone && <span className="error-message">{errors.businessPhone}</span>}
      </div>

      <div className="form-group">
        <label><p>Mobile Phone:</p></label>
        <input
          type="text"
           className='form-control'
          name="mobilePhone"
          value={formData.mobilePhone}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>Fax:</p></label>
        <input
          type="text"
           className='form-control'
          name="fax"
          value={formData.fax}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>Website:</p></label>
        <input
          type="text"
           className='form-control'
          name="website"
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>Twitter Handle:</p></label>
        <input
          type="text"
           className='form-control'
          name="twitterHandle"
          value={formData.twitterHandle}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>Instagram Profile:</p></label>
        <input
          type="text"
           className='form-control'
          name="instagramProfile"
          value={formData.instagramProfile}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>LinkedIn Profile:</p></label>
        <input
          type="text"
           className='form-control'
          name="linkedInProfile"
          value={formData.linkedInProfile}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>Facebook Profile:</p></label>
        <input
          type="text"
           className='form-control'
          name="facebookProfile"
          value={formData.facebookProfile}
          onChange={handleChange}
        />
      </div>

      <div className="file-upload">
        <div className='form-group'>
      <label><p>
          Upload Licenses</p>
        </label>
        </div>
        <input
          type="file"
          name="licenses"
          id="file"
          className="inputfile"
          multiple
          onChange={(e) => setFormData({ ...formData, licenses: e.target.files })}
        />
       
      </div>

      <div style={{ marginTop: '20px', display: 'flex'}}>
        <input
          type="checkbox"
          name="permission"
          checked={formData.permission}
          onChange={handleChange}
        /> 
        <span style ={{marginLeft: '10px'}}>      <label><p> I give permission to display my contact information (business phone number and email) on market websites.</p></label>
        </span>
      </div>


      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button type="submit" className='default-btn' onClick={handleValidations}>Save</button>
      </div>
    </form>
  );
};

export default CompanyInfoForm;
