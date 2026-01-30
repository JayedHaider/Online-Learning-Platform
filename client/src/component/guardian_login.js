import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import { useNavigate} from 'react-router-dom';
//import {setL}
const  Guardianlogin = () => {
    const [Guardian, setGuardian] = useState('');
    const [password, setPassword] = useState('');
    
    const navigate = useNavigate();
    const send_data = {Guardian, password}
    const handleClick = async (e) => {
        e.preventDefault();
        try {
            /*const res = await axios.post('http://127.0.0.1:3001/Guardianlogin', {
                Guardian,
                password*/
                const res = await axios.post(/*'http://127.0.0.1:3001/login'*/'http://localhost:8080/guardian/data',send_data,{
                    //user,
                    //password
                    headers: {
                        'Content-Type': 'application/json'
                    }
                
            });
            const GuardianData = res.data;
           //const use = 1;
            console.log(GuardianData);
          navigate('/guardiandash',{state : {GuardianData} } )
          //navigate('/Dashboard',{state : {use} } )
          console.log(res);
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const BackClick = async (e) => {
        e.preventDefault();
        try { 
            const cou = -1; 
           console.log("IN BACK FUNCTION");
           navigate(-1)
           //Redirect("/dashboard");
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };

    return (
        <div className='.page-container'>
            <div className='page-content'>
                <div className = "page-header">
                    <h1>WELCOME TO Guardian LOGIN PAGE</h1>
                </div>
                <form action='' className='form-input'>
                    <div className='styled-input'>
                        <input
                            type='email'
                            className='input-control'
                            id='email'
                            placeholder='Enter Username'
                            onChange={(e) => {
                                setGuardian(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='password'
                            className='input-control'
                            id='password'
                            placeholder='Enter password'
                            onChange={(e) => {
                                setPassword(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick={handleClick} className='styled-button'>
                            <b>LOG IN</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {BackClick} className='styled-button'>
                            <b>Back</b>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
export default Guardianlogin