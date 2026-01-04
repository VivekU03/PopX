import { useState } from 'react';
import "./App.css";
import {Routes, Route} from "react-router-dom";
import Welcome from "./pages/Welcome/Welcome";
import Login from "./pages/Login/Login";
import SignUp from "./pages/SignUp/SignUp";
import Account from './pages/Account/Account';

function App() {
  return (
    <div className="app-wrapper">
      <Routes>
      <Route path="/" element={<Welcome/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signUp" element={<SignUp/>}/>
      <Route path="account" element={<Account/>}/>
    </Routes>
    </div>
  )
}

export default App;
