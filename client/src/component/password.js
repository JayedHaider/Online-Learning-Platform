import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

const PasswordElement = ()=>{
    const location = useLocation();
    const userData = location.state && location.state.userData;
    const [Password, setPassword] = useState('');
    const [PrevPass, setPrevPass] = useState('');
    //const use = location.state && location.state.use;
    const navigate = useNavigate();

    const PasswordChangeClick = async (e) => {
        e.preventDefault();
        const Sid = userData[0];
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Passwordchange', {
                Password,
                PrevPass,
                Sid
            });
          navigate('/Update')
            console.log(res);
            //const courseData = res.data[0];
            //console.log(courseData,"THIS IS COURSEDATA");
            //navigate('/course',{state : {courseData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    //const Redirect = redirect();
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
                    <div className='blockquote'>
                      <h2> Password Change Form</h2>
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Previous Password'
                            onChange={(e) => {
                                setPrevPass(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter New Password'
                            onChange={(e) => {
                                setPassword(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {PasswordChangeClick} className='styled-button'>
                            <b>Submit</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {BackClick} className='styled-button'>
                            <b>Back</b>
                        </button>
                    </div>
            </div>
        </div>
    );
}
export default PasswordElement
