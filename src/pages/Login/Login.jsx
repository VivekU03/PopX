import "./Login.css";
import Button from "../../components/Button/Button";
import Input from "../../components/Input/Input";
import { useNavigate } from "react-router-dom";


const Login = () => {
    const navigate = useNavigate();

    return (
        <div className="login-container">
            <form className="form-wrapper">
                <h2>Signin to your PopX account</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
                <div className="input-wrap">
                    <Input label="Email Address" placeholder="Enter email address" />
                    <Input label="Password" placeholder="Enter password" />
                </div>
                <Button label="Login" variant="tertiary" type="button" onClick={() => navigate("/account")}/>
            </form>
        </div>
    )
}

export default Login;