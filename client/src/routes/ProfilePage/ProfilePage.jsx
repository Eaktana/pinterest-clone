import "./ProfilePage.css";
import Images from "../../components/Images/Images";
import { useState } from "react";
import Gallery from "../../components/Gallery/Gallery";
import Collections from "../../components/Collections/Collections";

function ProfilePage() {
  const [type, setType] = useState("saved");

  return (
    <div className="profile-page">
      <Images
        src="/general/noAvatar.png"
        alt=""
        className="profile-img"
        w={120}
        h={120}
      />
      <h1 className="profile-name">Jhon</h1>
      <span className="profile-username">@John</span>
      <div className="follow-count">10 followers · 23 following</div>
      <div className="profile-interactions">
        <div className="profile-icon">
          <Images src="/general/share.svg" alt="" className="icon-size" />
        </div>
        <div className="profile-buttons">
          <button>Messege</button>
          <button>Follow</button>
        </div>
        <div className="profile-icon">
          <Images src="/general/more.svg" alt="" className="icon-size" />
        </div>
      </div>
      <div className="profile-options">
        <span
          onClick={() => setType("created")}
          className={type === "created" ? "active" : ""}
        >
          Create
        </span>
        <span
          onClick={() => setType("saved")}
          className={type === "saved" ? "active" : ""}
        >
          Saved
        </span>
      </div>
      {type === "created" ? <Gallery /> : <Collections />}
    </div>
  );
}

export default ProfilePage;
