import { useContext, useEffect, useState } from "react";
import Cookies from 'js-cookie';
import { Tap4VendorContext } from "../../contexts";

export const withAuth = (WrappedComponent, allowedRoles = []) => {
  return (props) => {
    const [isValidUserRole, setIsValidUserRole] = useState(false);
    const [loading, setLoading] = useState(true); // Loading state
    const { userRole } = useContext(Tap4VendorContext);

    useEffect(() => {
      const role = Cookies.get('userRole');
      // const isAuthorized = Cookies.get('isAuthorized') === 'true';

      console.log("userole", role);
      console.log('contains', allowedRoles.includes(role));

      if (allowedRoles.includes(role)) {
        console.log('inside IF');
        setIsValidUserRole(true);
      } else {
        setIsValidUserRole(false);
      }

      setLoading(false); 
    }, [allowedRoles]);

    const isAuthorized = Cookies.get('isAuthorized') === 'true';
    console.log('cookies isAuthorized after', isAuthorized);

    if (loading) {
      return <div>Loading...</div>; // Loading indicator
    }

    return (
      <WrappedComponent 
        {...props} 
        isAuthorized={isAuthorized} 
        isValidRole={isValidUserRole} 
      />
    );
  };
};
