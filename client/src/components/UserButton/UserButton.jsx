import { useState } from "react";
import Images from "../Images/Images";
import "./UserButton.css";

function UserButton() {
  const [open, setOpen] = useState(false);

  const currentUser = true;

  return currentUser ? (
    <div className="user-button">
      <Images src="/general/noAvatar.png" alt="" />
      <Images
        onClick={() => setOpen((prev) => !prev)}
        src="/general/arrow.svg"
        alt=""
        className="arrow"
      />
      {open && (
        <div className="user-options">
          <div className="user-option">Profile</div>
          <div className="user-option">Settings</div>
          <div className="user-option">Logout</div>
        </div>
      )}
    </div>
  ) : (
    <a href="/" className="login-link">
      Login/Signup
    </a>
  );
}

export default UserButton;
