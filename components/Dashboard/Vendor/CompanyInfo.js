import React, { useState } from 'react';

const BusinessInfoForm = ({ handleSubmit }) => {
  const [formData, setFormData] = useState({
    businessStructure: '',
    vendorType: '',
    businessOwners: '',
    yearEstablished: '',
    fullTimeEmployees: '',
    partTimeEmployees: '',
    interns: '',
    volunteers: '',
    certifiedOrganic: false,
    isFarm: '',
    acresCultivated: '',
    parcel: [{ acreage: '', status: '', location: '', parcelNumber: '' }],
    pestControlMethods: '',
    weedControlMethods: '',
    waterManagementMethods: '',
    certifiedNaturallyGrown: false,
    usesGMO: false,
    gmoDescription: '',
    notProcessedByMe: false,
    processorDetails: '',
    productsSold: '',
    businessInfo: '',
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.businessStructure) newErrors.businessStructure = 'Business Structure is required';
    if (!formData.vendorType) newErrors.vendorType = 'Vendor Type is required';
    if (!formData.businessOwners) newErrors.businessOwners = 'Business Owners is required';
    if (!formData.yearEstablished) newErrors.yearEstablished = 'Year Established is required';
    if (!formData.fullTimeEmployees) newErrors.fullTimeEmployees = 'Full-time employees count is required';
    if (!formData.partTimeEmployees) newErrors.partTimeEmployees = 'Part-time employees count is required';
    if (!formData.interns) newErrors.interns = 'Intern count is required';
    if (!formData.volunteers) newErrors.volunteers = 'Volunteer count is required';
    if (!formData.isFarm) newErrors.isFarm = 'Please indicate if this business is a farm/ranch';
    if (!formData.acresCultivated) newErrors.acresCultivated = 'Acres cultivated is required';
    if (!formData.pestControlMethods) newErrors.pestControlMethods = 'Pest Control Methods are required';
    if (!formData.weedControlMethods) newErrors.weedControlMethods = 'Weed Control Methods are required';
    if (!formData.waterManagementMethods) newErrors.waterManagementMethods = 'Water Management Methods are required';
    if (!formData.productsSold) newErrors.productsSold = 'Where are your products sold? is required';
    if (!formData.businessInfo) newErrors.businessInfo = 'Business Description is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith('parcel')) {
      const index = parseInt(name.split('[')[1].split(']')[0]);
      const key = name.split('.')[1];
      const updatedParcel = [...formData.parcel];
      updatedParcel[index][key] = value;
      setFormData({ ...formData, parcel: updatedParcel });
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: type === 'checkbox' ? checked : value,
      }));
    }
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
    e.preventDefault();
    // const validationErrors = validateForm();
    // if (Object.keys(validationErrors).length > 0) {
    //   setErrors(validationErrors);
    // } else {
    //   setErrors({});
      handleSubmit(formData);
    //}
  };

  return (
    <form onSubmit={handleFormSubmit} className="company-info-form">
      <div className="form-group">
        <label><p>Business Structure:</p></label>
        <select
          name="businessStructure"
          value={formData.businessStructure}
            className='form-control'
          onChange={handleChange}
          required
        >
          <option value="">Select</option>
          <option value="Collaborative">Collaborative</option>
          <option value="Corporation">Corporation</option>
          
        </select>
        {errors.businessStructure && <span className="error-message">{errors.businessStructure}</span>}
      </div>

      <div className="form-group">
        <label><p>Vendor Type:</p></label>
        <select
          name="vendorType"
          value={formData.vendorType}
          onChange={handleChange}
          className='form-control'
          required
        >
          <option value="">Select</option>
  
        </select>
        {errors.vendorType && <span className="error-message">{errors.vendorType}</span>}
      </div>

      <div className="form-group">
        <label><p>Business Description:</p></label>
        <textarea
          name="businessInfo"
            className='form-control'
          value={formData.businessInfo}
          onChange={handleChange}
          required
        />
        {errors.businessInfo && <span className="error-message">{errors.businessInfo}</span>}
      </div>

      <div className="form-group">
        <label><p>Business Owners:</p></label>
        <input
          type="text"
          name="businessOwners"
          value={formData.businessOwners}
          className="form-control"
          onChange={handleChange}
          required
        />
        {errors.businessOwners && <span className="error-message">{errors.businessOwners}</span>}
      </div>

      <div className="form-group">
        <label><p>Year Established:</p></label>
        <input
          type="text"
          name="yearEstablished"
          value={formData.yearEstablished}
          className="form-control"
          onChange={handleChange}
          required
        />
        {errors.yearEstablished && <span className="error-message">{errors.yearEstablished}</span>}
      </div>

      <div className="form-group">
        <label><p>Number of Full-time employees:</p></label>
        <input
          type="number"
          name="fullTimeEmployees"
          min={0}
          value={formData.fullTimeEmployees}
          className="form-control"
          onChange={handleChange}
          required
        />
        {errors.fullTimeEmployees && <span className="error-message">{errors.fullTimeEmployees}</span>}
      </div>

      <div className="form-group">
        <label><p>Number of Part-time employees:</p></label>
        <input
          type="number"
          min={0}
          name="partTimeEmployees"
          value={formData.partTimeEmployees}
          className="form-control"
          onChange={handleChange}
          required
        />
        {errors.partTimeEmployees && <span className="error-message">{errors.partTimeEmployees}</span>}
      </div>

      <div className="form-group">
        <label><p>Number of Interns:</p></label>
        <input
          type="number"
          className="form-control"
          name="interns"
          min={0}
          value={formData.interns}
          onChange={handleChange}
          required
        />
        {errors.interns && <span className="error-message">{errors.interns}</span>}
      </div>

      <div className="form-group">
        <label><p>Number of Volunteers:</p></label>
        <input
          type="number"
          className="form-control"
          name="volunteers"
          min={0}
          value={formData.volunteers}
          onChange={handleChange}
          required
        />
        {errors.volunteers && <span className="error-message">{errors.volunteers}</span>}
      </div>

      <div className="form-group">
        <label><p>My business is certified organic:</p></label>
        <input
          type="checkbox"
          name="certifiedOrganic"
          
          checked={formData.certifiedOrganic}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>Is this business a farm/ranch?:</p></label>
        <input
          type="radio"
          name="isFarm"
         
          value="yes"
          checked={formData.isFarm === 'yes'}
          onChange={handleChange}
          required
        /> Yes
        <input
          type="radio"
          name="isFarm"
          value="no"
          checked={formData.isFarm === 'no'}
   
          onChange={handleChange}
          required
        /> No
        {errors.isFarm && <span className="error-message">{errors.isFarm}</span>}
      </div>

      <div className="form-group">
        <label><p>How many acres do you cultivate/produce?:</p></label>
        <input
          type="number"
          name="acresCultivated"
          min={0}
          className="form-control"
          value={formData.acresCultivated}
          onChange={handleChange}
          required
        />
        {errors.acresCultivated && <span className="error-message">{errors.acresCultivated}</span>}
      </div>

      {/* <div className="form-group">
        <label><p>Parcel:</p></label>
        <table>
          <thead>
            <tr>
              <th><p>Acreage</p></th>
              <th><p>Status</p></th>
              <th><p>Location</p></th>
              <th><p>Parcel Number</p></th>
            </tr>
          </thead>
          <tbody>
            {formData.parcel.map((_, index) => (
              <tr key={index}>
                <td>
                  <input
                    type="number"
                    name={`parcel[${index}].acreage`}
                    className="form-control"
                    value={formData.parcel[index].acreage}
                    onChange={handleChange}
                    required
                  />
                </td>
                <td>
                  <select
                    name={`parcel[${index}].status`}
                    value={formData.parcel[index].status}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select</option>
                    <option value="Owned">Owned</option>
                    <option value="Leased">Leased</option>
                  </select>
                </td>
                <td>
                  <input
                    type="text"
                    name={`parcel[${index}].location`}
                    value={formData.parcel[index].location}
                    className="form-control"
                    onChange={handleChange}
                    required
                  />
                </td>
                <td>
                  <input
                    type="text"
                    name={`parcel[${index}].parcelNumber`}
                    value={formData.parcel[index].parcelNumber}
                    className="form-control"
                    onChange={handleChange}
                    required
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div> */}

      <div className="form-group">
        <label><p>Pest Control Methods:</p></label>
        <textarea
          name="pestControlMethods"
            className='form-control'
          value={formData.pestControlMethods}
          onChange={handleChange}
          required
        />
        {errors.pestControlMethods && <span className="error-message">{errors.pestControlMethods}</span>}
      </div>

      <div className="form-group">
        <label><p>Weed Control Methods:</p></label>
        <textarea
          name="weedControlMethods"
          value={formData.weedControlMethods}
            className='form-control'
          onChange={handleChange}
          required
        />
        {errors.weedControlMethods && <span className="error-message">{errors.weedControlMethods}</span>}
      </div>

      <div className="form-group">
        <label><p>Water Management Methods:</p></label>
        <textarea
          name="waterManagementMethods"
            className='form-control'
          value={formData.waterManagementMethods}
          onChange={handleChange}
          required
        />
        {errors.waterManagementMethods && <span className="error-message">{errors.waterManagementMethods}</span>}
      </div>

      <div className="form-group" style={{ display: 'flex', alignItems: 'center' }}>
  <label ><p>My Business is certified naturally grown:</p></label>
  <input
  style = {{marginLeft: '80px'}}
    type="checkbox"
    name="certifiedNaturallyGrown"
    checked={formData.certifiedNaturallyGrown}
    onChange={handleChange}
  />
</div>


      <div className="form-group" style={{ display: 'flex', alignItems: 'center' }}>
        <label><p>My farm uses Genetically Modified Organism (GMO) Seeds:</p></label>
        <input
        
          type="checkbox"
          name="usesGMO"
         
          checked={formData.usesGMO}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>If checked, please describe:</p></label>
        <textarea
          name="gmoDescription"
            className='form-control'
          value={formData.gmoDescription}
          onChange={handleChange}
        />
      </div>

      <div className="form-group" style={{ display: 'flex', alignItems: 'center' }}>
        <label><p>Check if any part of the processing or preparation of your product is not done by you:</p></label>
        <input
        style={{marginRight: '40px'}}
          type="checkbox"
          name="notProcessedByMe"
          checked={formData.notProcessedByMe}
        
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>If checked, please indicate which products and then name and location of any secondary processor or co-packer:</p></label>
        <textarea
          name="processorDetails"
            className='form-control'
          value={formData.processorDetails}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>Please describe about your business*:</p></label>
        <textarea
          name="processorDetails"
            className='form-control'
          value={formData.businnessInfo}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>Where are your products currently sold?:</p></label>
        <textarea
          name="productsSold"
          value={formData.productsSold}
            className='form-control'
          onChange={handleChange}
          required
        />
        {errors.productsSold && <span className="error-message">{errors.productsSold}</span>}
      </div>

      <div className="form-group">
        <label><p>Upload Business Logo (This would be shown on you listing profile.)</p></label>
        <input
          type="file"
          name="businessImage"
          required
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label><p>Upload Cover Photo (This would be shown your details page.)</p></label>
        <input
          type="file"
          name="businessImage"
          required
          onChange={handleChange}
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button type="submit" className='default-btn' onClick={handleValidations}>Save</button>
      </div>
    </form>
  );
};

export default BusinessInfoForm;
