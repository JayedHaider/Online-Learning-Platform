import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const AuthoritySearchInstructorElement = ()=>{
    const location = useLocation();
    //const courseData = location.state && location.state.courseData;
    //const use = location.state && location.state.use;
    //const [Name, setName] = useState('');
     arr = location.state && location.state.SearchinstructorData;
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
                    <h1> Filtered Instructor Information</h1>
                </div>
                    <div className='blockquote'>
                        {arr.map((tutor)=>(
                            <div className='blockquote'>
                                <ul class='nice-list'>
                                    <li>
                                    <p>Instructor id : {tutor[0]} </p>
                        <p>Name : {tutor[1]}</p>
                        <p>Experience : {tutor[2]} Years</p>
                        <p>Monthly Salary : {tutor[3]} BDT</p>
                        <p>Rating : {tutor[4]}</p>
                        <p>Email : {tutor[5]}</p>
                        <p>Age : {tutor[6]} Year</p>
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

export default AuthoritySearchInstructorElement