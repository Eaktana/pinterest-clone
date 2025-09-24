import Images from "../Images/Images";
import "./PostInteractions.css";

function PostInteractions() {
  return (
    <div className="post-interactions">
      <div className="interaction-icons">
        <div className="post-icon">
          <Images src="/general/react.svg" alt=""/>
        </div>
        <div className="post-icon">
          <Images src="/general/share.svg" alt=""/>
        </div>
        <div className="post-icon">
          <Images src="/general/more.svg" alt="" />
        </div>
      </div>
      <button>Save</button>
    </div>
  );
}

export default PostInteractions;
