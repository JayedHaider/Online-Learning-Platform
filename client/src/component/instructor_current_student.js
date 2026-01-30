import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

const InstructorCurrentStudentElement = ()=>{
    const location = useLocation();
    const CurrentStudent = location.state && location.state.CurrentStudent;
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    const Redirect = redirect();
    const Detailslick = async (e) => {
        e.preventDefault();
        const I_ID = CurrentStudent[0];
        console.log(I_ID);
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Instructorcurrentstudentdetails', {
                I_ID
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const CurrentTutorData = res.data[0];
            const CurrentStudentData = res.data;
            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/instructorcurrentstudentdetails',{state : {CurrentStudentData} } )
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
                        <h3>You are currently Tutoring : {CurrentStudent[1]}  Student</h3>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {Detailslick}className='styled-button'>
                            <b>See Your Student Information In Details</b>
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

export default InstructorCurrentStudentElement