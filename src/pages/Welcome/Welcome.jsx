import React from 'react';
import './Welcome.css';
import Button from '../../components/Button/Button';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {

  const navigate = useNavigate();

  return (
    <div className="welcome ">
        <h1>Welcome to PopX</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>
        <div className="btn-wrap">
          <Button label="Create Account" onClick={()=> navigate("/signUp")}/>
          <Button label="Already Registered? Login" variant="secondary" onClick={() => navigate("/login")}/>
        </div>
    </div>
  )
}

export default Welcome;