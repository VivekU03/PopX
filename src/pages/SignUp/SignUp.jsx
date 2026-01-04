import "./SignUp.css";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import { useNavigate } from "react-router-dom";


const SignUp = () => {

    const navigate = useNavigate();

    return(
        <div className="sign-up-container">
            <form className="form-wrapper">
                <h2>Create your PopX account</h2>
                <div className="input-wrap">
                    <Input label="Full Name" placeholder="Marry Doe" required />
                    <Input label="Phone number" placeholder="Marry Doe" required />
                    <Input label="Email address" placeholder="Marry Doe" required/>
                    <Input label="Password" placeholder="Marry Doe" required />
                    <Input label="Company name" placeholder="Marry Doe" />
                </div>
                <div className="radio-group">
                    <p className="radio-label">Are you an Agency?<span className="required">*</span></p>
                    <div className="radio-btn-option">
                    <label>
                        <input type="radio" name="agency" defaultChecked/> Yes
                    </label>
                    <label>
                        <input type="radio" name="agency" /> No
                    </label>
                    </div>
                </div>
                <div className="btn-wrap">
                    <Button label="Create Account" onClick={() => navigate("/account")}/>
                </div>
            </form>
        </div>
    );
};


export default SignUp;