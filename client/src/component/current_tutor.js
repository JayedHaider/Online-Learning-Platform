import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

const CurrentTutorElement = ()=>{
    const location = useLocation();
    const CurrentTutionData = location.state && location.state.CurrentTutionData;
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    const Redirect = redirect();
    const Detailslick = async (e) => {
        e.preventDefault();
        const S_ID = CurrentTutionData[0];
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Tutordetails', {
                S_ID
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const CurrentTutorData = res.data[0];
            const CurrentTutorData = res.data;
            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/tutordetails',{state : {CurrentTutorData} } )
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
                    <div className='blockquote'>
                        <h2>You are currently being Tutored by : {CurrentTutionData[1]}  Tutor</h2>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {Detailslick}className='styled-button'>
                            <b>See Your Tutor Information</b>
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

export default CurrentTutorElement