import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const AuthorityRemoveInstructor = ()=>{
    const location = useLocation();
    //const courseData = location.state && location.state.courseData;
    //const use = location.state && location.state.use;
    const [I_ID, setI_ID] = useState('');
     //arr = location.state && location.state.AuthorityinstructorData;
    const navigate = useNavigate();
    const Redirect = redirect();
    const SubmitClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Removeinstructor', {
                I_ID
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const courseData = res.data[0];
            //const SearchinstructorData = res.data;
            //console.log(courseData,"THIS IS COURSEDATA");
            navigate('/UPdate' );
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
            <div className = "blockquote">
                    <h1> Instructor Remove Form</h1>
                </div>
                <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Instructor ID Of The Instructor You Want To Delete'
                            onChange={(e) => {
                                setI_ID(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {SubmitClick} className='styled-button'>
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

export default AuthorityRemoveInstructor