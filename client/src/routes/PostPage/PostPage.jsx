import "./PostPage.css";
import PostInteractions from "../../components/PostInteractions/PostInteractions";
import Images from "../../components/Images/Images";
import Comments from "../../components/Comments/Comments";
import { Link } from "react-router-dom";

function PostPage() {
  return (
    <div className="post-page">
      <svg
        aria-hidden="true"
        aria-label=""
        class="Hn_ gUZ U9O Uvi"
        height="24"
        role="img"
        viewBox="0 0 24 24"
        width="24"
      >
        <path d="m4.41 13 6.3 6.3-1.42 1.4L.6 12l8.7-8.7 1.42 1.4L4.4 11H24v2z"></path>
      </svg>
      <div className="post-container">
        <div className="post-img">
          <Images src={"/pins/pin1.jpeg"} alt="" w={736} />
        </div>
        <div className="post-detail">
          <PostInteractions />
          <Link to={`/john`} className="post-user">
            <Images src={"/general/noAvatar.png"} />
            <span>John</span>
          </Link>
          <Comments />
        </div>
      </div>
    </div>
  );
}

export default PostPage;
