import { Link } from "react-router-dom";
import Images from "../Images/Images";
import "./LeftBar.css";

function LeftBar() {
  return (
    <div className="left-bar">
      <div className="menu-icons">
        <Link to="/" className="menu-icon">
          <Images src="/general/logo.png" alt="" className="logo" />
        </Link>
        <Link to="/" className="menu-icon">
          <Images src="/general/home.svg" alt=""/>
        </Link>
        <Link to="/create" className="menu-icon">
          <Images src="/general/create.svg" alt=""/>
        </Link>
        <Link to="/" className="menu-icon">
          <Images src="/general/updates.svg" alt=""/>
        </Link>
        <Link to="/" className="menu-icon">
          <Images src="/general/messages.svg" alt=""/>
        </Link>
      </div>
      <Link to="/" className="menu-icon">
        <Images src="/general/settings.svg" alt=""/>
      </Link>
    </div>
  );
}

export default LeftBar;
