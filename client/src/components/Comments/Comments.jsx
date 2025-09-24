import "./Comments.css";
import Images from "../Images/Images";
import EmojiPicker from "emoji-picker-react";
import { useState } from "react";

function Comments() {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  return (
    <div className="comments">
      <div className="comment-list">
        <span className="comment-count">5 comment</span>
        <div className="comment">
          <Images src="/general/noAvatar.png" alt="" />
          <div className="comment-content">
            <span className="comment-user">John</span>
            <p className="comment-text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam eos
              reprehenderit corrupti ducimus nesciunt, consequatur provident
              nemo pariatur praesentium culpa illum, eligendi, maiores deleniti
              sunt. Sit vero aliquid nesciunt odio!
            </p>
            <span className="comment-time">2d</span>
          </div>
        </div>
        <div className="comment">
          <Images src="/general/noAvatar.png" alt="" />
          <div className="comment-content">
            <span className="comment-user">John</span>
            <p className="comment-text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam eos
              reprehenderit corrupti ducimus nesciunt, consequatur provident
              nemo pariatur praesentium culpa illum, eligendi, maiores deleniti
              sunt. Sit vero aliquid nesciunt odio!
            </p>
            <span className="comment-time">2d</span>
          </div>
        </div>
        <div className="comment">
          <Images src="/general/noAvatar.png" alt="" />
          <div className="comment-content">
            <span className="comment-user">John</span>
            <p className="comment-text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam eos
              reprehenderit corrupti ducimus nesciunt, consequatur provident
              nemo pariatur praesentium culpa illum, eligendi, maiores deleniti
              sunt. Sit vero aliquid nesciunt odio!
            </p>
            <span className="comment-time">2d</span>
          </div>
        </div>
        <div className="comment">
          <Images src="/general/noAvatar.png" alt="" />
          <div className="comment-content">
            <span className="comment-user">John</span>
            <p className="comment-text">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quam eos
              reprehenderit corrupti ducimus nesciunt, consequatur provident
              nemo pariatur praesentium culpa illum, eligendi, maiores deleniti
              sunt. Sit vero aliquid nesciunt odio!
            </p>
            <span className="comment-time">2d</span>
          </div>
        </div>
        <form className="comment-form">
          <input type="text" placeholder="Add a comment..." />
          <div className="emoji">
            <div onClick={() => setShowEmojiPicker(!showEmojiPicker)}>🤨</div>
            {showEmojiPicker && (
              <div className="emoji-picker">
                <EmojiPicker />
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Comments;
