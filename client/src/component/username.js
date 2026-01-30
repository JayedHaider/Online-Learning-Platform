import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

const UserElement = ()=>{
    const location = useLocation();
    const userData = location.state && location.state.userData;
    const [User, setUser] = useState('');
    const [PrevUser, setPrevUser] = useState('');
    //const use = location.state && location.state.use;
    const navigate = useNavigate();

    const UserChangeClick = async (e) => {
        e.preventDefault();
        const Sid = userData[0];
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Userchange', {
                User,
                PrevUser,
                Sid
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            navigate('/Update')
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
                      <h2> Username Change Form</h2>
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Previous Username'
                            onChange={(e) => {
                                setPrevUser(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter New Username'
                            onChange={(e) => {
                                setUser(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {UserChangeClick} className='styled-button'>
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

export default UserElement