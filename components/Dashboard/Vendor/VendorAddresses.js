import React, {useState} from 'react';


const AddressInfoForm = ({ handleSubmit }) => {

  const [formData, setFormData] = useState({
    country: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    postalCode: '',
    mailCountry: '',
    mailAddress1: '',
    mailAddress2: '',
    mailCity: '',
    mailState: '',
    mailPostalCode: null,
  });

  const [errors, setErrors] = useState({});

  const [isMailPhysicalFlag, setIsMailPhysicalFLag] = useState(false);


  const validateForm = () => {
    const newErrors = {};
    if (!formData.country) newErrors.country = 'Country is required';
    if (!formData.address1) newErrors.address1 = 'Address1 is required';
    if (!formData.city) newErrors.city = 'City is required';
    if (!formData.state) newErrors.state = 'State is required';
    return newErrors;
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

  const toggleMailPhysicalFlag = () => {
    console.log('Toggled')
    setIsMailPhysicalFLag(!isMailPhysicalFlag);
    if(isMailPhysicalFlag)
    {
      setMailToPhysicalAddress();
    }
  }

  const setMailToPhysicalAddress = () => {
    console.log(formData.Country)
    formData.mailCountry = formData.country
  }

  const handleChange = () => {
    setFormData((prevData) => ({
      ...prevData,
      // [name]: type === 'checkbox' ? checked : value,
    }));
  }

  return (
    <form onSubmit={handleSubmit} className="company-info-form">
     

     <p><h4>Physical Address</h4></p>

      <div className="form-group">
        <label><p>Country*:</p></label>
        <input type="text" name= "country" required onChange={handleChange}/>
        {errors.country && <span className="error-message">{errors.country}</span>}
      </div>

      <div className="form-group">
        <label><p>Address1*:</p></label>
        <input type="text" name= "address1" required onChange={handleChange}/>
        {errors.address1 && <span className="error-message">{errors.address1}</span>}
      </div>

      <div className="form-group">
        <label><p>Address2:</p></label>
        <input type="text" name= "address2" onChange={handleChange}/>
      </div>

      <div className="form-group">
        <label><p>City*:</p></label>
        <input type="text" name= "city" required onChange={handleChange}/>
        {errors.city && <span className="error-message">{errors.city}</span>}
      </div>

      <div className="form-group">
        <label><p>State*:</p></label>
        <input type="text" name= "state" required onChange={handleChange}/>
        {errors.state && <span className="error-message">{errors.state}</span>}
      </div>

      <div className="form-group">
        <label><p>ZIP/PostalCode:</p></label>
        <input type="text" name= "postalCode"  onChange={handleChange}/>
      </div>

<h4><input type= "checkbox" onClick={toggleMailPhysicalFlag}/>  Mailing address same as Physical address?</h4>


      <p><h4>Mailing Address</h4></p>

      <div className="form-group">
        <label><p>Country*:</p></label>
        <input type="text" name= "mailCountry" required onChange={handleChange}/>
      </div>

      <div className="form-group">
        <label><p>Address1*:</p></label>
        <input type="text" name= "mailAddress1" required onChange={handleChange}/>
      </div>

      <div className="form-group">
        <label><p>Address2:</p></label>
        <input type="text" name= "mailAddress2" onChange={handleChange}/>
      </div>

      <div className="form-group">
        <label><p>City*:</p></label>
        <input type="text" name = "mailCity" required onChange={handleChange}/>
      </div>

      <div className="form-group">
        <label><p>State*:</p></label>
        <input type="text" name = "mailState" required onChange={handleChange}/>
      </div>

      <div className="form-group">
        <label><p>ZIP/PostalCode:</p></label>
        <input type="text" name = "mailPostalCode" onChange={handleChange}/>
      </div>

     

      
      <div style={{ display: 'flex', justifyContent: 'center' }}>
  <button type="submit" className='default-btn' onClick={handleValidations}>Save</button>
</div>
    </form>
  );
};

export default AddressInfoForm;
