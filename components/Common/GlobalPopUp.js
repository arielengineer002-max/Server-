import React, { useState, useContext, useEffect } from "react";
import { Country, State } from "country-state-city";
import { Tap4VendorContext } from "../../contexts";
import { useRouter } from "next/navigation";

import Cookies from 'js-cookie';




const GlobalPopUp = ({ head, body }) => {
    const router = useRouter()
    const [isModalShow, setIsModalShow] = useState(true);
    const { togglPopup } = useContext(Tap4VendorContext);
    useEffect(()=>{
        togglPopup();
    },[])
    const handleAuthClosing = () => {
        togglPopup();
        setIsModalShow(false)
    }

    return (
        <>{
            isModalShow ?
                <>
                    <div className="modal loginRegisterModal show" id="loginRegisterModal" >
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                                <button type="button" className="close" onClick={handleAuthClosing}>
                                    <i className="bx bx-x"></i>
                                </button>
                                {body}
                            </div>
                        </div>
                    </div >

                </>
                :
                <></>
        }
        </>
    );
};

export default GlobalPopUp;
