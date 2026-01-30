import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const HomeElement = ()=>{
    //const [TutorDetails,setTutorDetails] = useState([]);
    const [Holder, setHolder] = useState('');
    const location = useLocation();
    //const CurrentTutorData = location.state && location.state.CurrentTutorData;
    //console.log(CurrentTutorData);
    //TutorDetails = CurrentTutorData;
    //arr = location.state && location.state.LectureData;
    //setTutorDetails(CurrentTutorData);
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    const Redirect = redirect();
    const IdentityClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
          //navigate('/passwordchange')
         console.log(Holder);
         if(Holder === "STUDENT")
         {
            navigate('/login');
         }
         if(Holder === "INSTRUCTOR")
         {
            navigate('/Instructorlogin');
         }
         if(Holder === "AUTHORITY")
         {
            navigate('/Authoritylogin');
         }
         if(Holder === "GUARDIAN")
         {
            navigate('/Guardianlogin');
         }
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
                <h1>WELCOME TO  HOMEPAGE</h1>
            </div>
            <div className='dropdown'>
            <select value={IdentityClick} className='.dropdown select' onChange={(e) => {
                                setHolder(e.target.value);
                            }}>
  <option value="">Select an option</option>
  <option value="STUDENT">Enter as A Student</option>
  <option value="INSTRUCTOR">Enter as An Instructor</option>
  <option value="AUTHORITY">Enter as An Authority</option>
  <option value="GUARDIAN">Enter as Guardian</option>
</select>
        </div>
        <div className='text-center'>
                        <button type="button" onClick = {IdentityClick} className='styled-button'>
                            <b>Submit</b>
                        </button>
                    </div>
        </div>
    </div>
    );
}

export default HomeElement