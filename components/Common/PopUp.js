export const GeneralPopUp = ({ title, buttons, onClose }) => {
    
    return (
        <div className="general-popup">
            <div className="popup-content">
               
                {buttons.map((button, index) => (
                    <div key={index} className="button-container">
                    <button className={button.className} onClick={button.onClick}>
                        {button.label}
                    </button>
                    {/* Add "or" text between buttons */}
                    {index < buttons.length - 1 && <div className="or-text">Or</div>}
                </div>
                ))}
                {/* <button onClick={onClose}>Cancel</button> */}
            </div>
        </div>
    );
};
