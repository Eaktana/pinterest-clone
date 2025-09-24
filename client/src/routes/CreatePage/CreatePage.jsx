import "./CreatePage.css";
import Images from "../../components/Images/Images";

function CreatePage() {
  return (
    <div className="create-page">
      <div className="create-top">
        <h1>Create Pin</h1>
        <button>Publish</button>
      </div>
      <div className="create-bottom">
        <div className="container-bottom-content"></div>
        <div className="upload">
          <div className="upload-title">
            <Images src="/general/upload.svg" alt="" />
            <span>Choose a file or drag and drop it here</span>
          </div>
          <div className="upload-info">
            <p>Drag and drop or click to upload</p>
          </div>
        </div>
        <form className="create-form">
          <div className="create-form-item">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              placeholder="Add a title"
              name="title"
              id="title"
            />
          </div>
          <div className="create-form-item">
            <label htmlFor="description">Description</label>
            <textarea
              rows={5}
              placeholder="Add a detailed description"
              name="description"
              id="description"
            />
          </div>
          <div className="create-form-item">
            <label htmlFor="link">Link</label>
            <input type="text" placeholder="Add a link" name="link" id="link" />
          </div>
          <div className="create-form-item">
            <label htmlFor="board">Board</label>
            <select name="board" id="board">
              <option>Choose a board</option>
              <option value="board1">Board 1</option>
              <option value="board2">Board 2</option>
              <option value="board3">Board 3</option>
            </select>
          </div>
          <div className="create-form-item">
            <label htmlFor="topics">Tagged topics</label>
            <input type="text" placeholder="Search for a tag" name="tags" id="tags" />
            <small>Don't worry, people won't see your tags</small>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePage;
