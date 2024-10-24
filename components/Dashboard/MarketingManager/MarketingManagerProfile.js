import React from 'react';
import { useForm } from 'react-hook-form';

const MarketingManagerProfileForm = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log(data);

    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="organization-form">
            <div className='form-group'>
                <label htmlFor="organizationName">Organization Name:</label>
                <input
                    id="organizationName"
                    {...register('organizationName', { required: 'Organization Name is required' })}
                />
                {errors.organizationName && <p className="error">{errors.organizationName.message}</p>}
            </div>

            <div className='form-group'>
                <label htmlFor="primaryContact">Primary Contact:</label>
                <input
                    id="primaryContact"
                    {...register('primaryContact', { required: 'Primary Contact is required' })}
                />
                {errors.primaryContact && <p className="error">{errors.primaryContact.message}</p>}
            </div>

            <div className='form-group'>
                <label htmlFor="logo">Logo:</label>
                <input type="file" id="logo" {...register('logo')} />
            </div>

            <div className='form-group'>
                <label htmlFor="website">Website:</label>
                <input type="url" id="website" {...register('website')} />
            </div>

            <div className='form-group'>
                <label htmlFor="phone">Phone:</label>
                <input
                    id="phone"
                    {...register('phone', { required: 'Phone is required' })}
                />
                {errors.phone && <p className="error">{errors.phone.message}</p>}
            </div>

            <div className='form-group'>
                <label htmlFor="fax">Fax:</label>
                <input id="fax" {...register('fax')} />
            </div>

            <div className='form-group'>
                <label htmlFor="email">Organization Email:</label>
                <input
                    type="email"
                    id="email"
                    {...register('email', { required: 'Organization email is required' })}
                />
                {errors.email && <p className="error">{errors.email.message}</p>}
            </div>

            <div className='form-group'>
                <label htmlFor="country">Country:</label>
                <select id="country" {...register('country', { required: 'Country is required' })}>
                    <option value="">Select a country</option>
                    <option value="US">United States</option>
                    <option value="CA">Canada</option>
                </select>
                {errors.country && <p className="error">{errors.country.message}</p>}
            </div>

            <div className='form-group'>
                <label htmlFor="address1">Address 1:</label>
                <input
                    id="address1"
                    {...register('address1', { required: 'Address 1 is required' })}
                />
                {errors.address1 && <p className="error">{errors.address1.message}</p>}
            </div>

            <div className='form-group'>
                <label htmlFor="address2">Address 2:</label>
                <input id="address2" {...register('address2')} />
            </div>

            <div className='form-group'>
                <label htmlFor="city">City:</label>
                <input
                    id="city"
                    {...register('city', { required: 'City is required' })}
                />
                {errors.city && <p className="error">{errors.city.message}</p>}
            </div>

            <div className='form-group'>
                <label htmlFor="state">State:</label>
                <input
                    id="state"
                    {...register('state', { required: 'State is required' })}
                />
                {errors.state && <p className="error">{errors.state.message}</p>}
            </div>

            <div className='form-group'>
                <label htmlFor="zip">Zip Code/Postal Code:</label>
                <input
                    id="zip"
                    {...register('zip', { required: 'Zip Code is required' })}
                />
                {errors.zip && <p className="error">{errors.zip.message}</p>}
            </div>
            <div className= 'd-flex justify-content-center'>
                <button className='default-btn' type="submit">Save</button>
            </div>
        </form>
    );
};

export default MarketingManagerProfileForm;
