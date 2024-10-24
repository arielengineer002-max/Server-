import { Tap4VendorContext } from "../../contexts"
import ChatContent from "../Dashboard/Chat/ChatContent"
import { useContext, useEffect } from "react"
import { withAuth } from "../Hoc/Auth";
import { Roles } from "../../utils/allowedRoles";
import { useRouter } from "next/router";
import toast from "react-hot-toast";


const ChatModal = ({isAuthorized, isValidRole}) => {
  const router = useRouter();
  const {closeChat, displayAuthModal, toggleAuthModal} = useContext(Tap4VendorContext);
  useEffect(() => {
    if (!isAuthorized  && !isValidRole) {
      toast.error("Please login to continue.");
      if (!displayAuthModal) {
        toggleAuthModal();
      }
      router.push("/");
    }
    else if(isAuthorized  && !isValidRole){
      toast.error("Please login or register as a market manager.");
      if (!displayAuthModal) {
        toggleAuthModal();
      }
      router.push("/");
    }
  }, [isAuthorized]);

  // Return null if not authorized
  if (isAuthorized === false || isValidRole === false) {
    return null;
  }




    const onClose = () => {
        closeChat();
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
           <ChatContent/>
        </div>
      </div>
    )
}

export default withAuth(ChatModal, [Roles.Manager]);