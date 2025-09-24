import "./GalleryItem.css";
import Images from "../Images/Images";
import { Link } from "react-router-dom";

function GalleryItem({ item }) {
  const optimizedHeight = (236 * item.height) / item.width;
  return (
    <div
      className="gallery-item"
      style={{ gridRowEnd: `span ${Math.ceil(item.height / 100)} ` }}
    >
      {/* <img src={item.media} alt="" /> */}
      <Images src={item.media} alt="" w={236} h={optimizedHeight} />
      <Link to={`/pin/${item.id}`} className="overlay"></Link>
      <button className="save-button">Save</button>
      <div className="overlay-icons">
        <button>
          <Images src="/general/share.svg" alt="" />
        </button>
        <button>
          <Images src="/general/more.svg" alt="" />
        </button>
      </div>
    </div>
  );
}

export default GalleryItem;
