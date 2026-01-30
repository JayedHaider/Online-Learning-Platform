import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const AuthoritySearchStudentElement = ()=>{
    const location = useLocation();
    //const courseData = location.state && location.state.courseData;
    //const use = location.state && location.state.use;
    //const [Name, setName] = useState('');
     arr = location.state && location.state.SearchstudentData;
    const navigate = useNavigate();
    const Redirect = redirect();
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
                    <h1> Filtered Student Information</h1>
                </div>
                    <div className='blockquote'>
                        {arr.map((tutor)=>(
                            <div className='blockquote'>
                                <ul class='nice-list'>
                                    <li>
                                    <p>Student id : {tutor[0]} </p>
                        <p> Student Name : {tutor[1]}</p>
                        <p>E-MAIL : {tutor[2]} </p>
                        <p>GENDER : {tutor[3]}</p>
                        <p>INSTITUTION : {tutor[4]}</p>
                        <p>Contact Number : {tutor[5]}</p>
                        <p>Date Of Birth : {tutor[6]}</p>
                        <p>Present Standard : {tutor[7]}</p>
                        <p> </p>
                        <p> </p>
                        </li>
                                </ul>
                            </div>
                        )
                        )}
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

export default AuthoritySearchStudentElement