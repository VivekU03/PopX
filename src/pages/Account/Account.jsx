import "./Account.css";
import userImg from "../../assets/user_img.png";
import CamIcon from "../../assets/cam_icon.png";


const Account = () => {
    return(
        <div className="account-wrapper ">
            <div className="account-heading">
                <h2>Account Settings</h2>
            </div>
            <div className="profile-wrapper">
                <div className="profile-img-wrap">
                    <img className="profile-img" src={userImg} alt="Profile img" />
                    <img className="cam-icon" src={CamIcon} alt="Camera icon" />
                </div>
                <div className="user-info">
                    <h3>Marry Doe</h3>
                    <p>Marry@Gmail.Com</p>
                </div>
            </div>
            <p className="description">Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam</p>
            <div className="dashed-line"></div>
        </div>
    )
}


export default Account;