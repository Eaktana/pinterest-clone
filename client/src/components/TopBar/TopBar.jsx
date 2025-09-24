import UserButton from "../UserButton/UserButton"
import Images from "../Images/Images"
import "./TopBar.css"

function TopBar() {
  return (
    <div className="topbar">
      <div className="search">
        {/* <img src="/general/search.svg" alt="" /> */}
        <Images src="/general/search.svg" alt="" />
        <input type="text" placeholder="Search" />
      </div>
      <UserButton />
    </div>
  )
}

export default TopBar