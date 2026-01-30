import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const InstructorLectureElement = ()=>{
    const location = useLocation();
    //const courseData = location.state && location.state.courseData;
    //const use = location.state && location.state.use;
     arr = location.state && location.state.IntructorLectureData;
    const navigate = useNavigate();
    const Redirect = redirect();
    const [Course, setCourse] = useState('');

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
                    <h1> Upcoming Lecture Information</h1>
                </div>
                    <div className='blockquote'>
                        {arr.map((tutor)=>(
                            <div className='blockquote'>
                                <ul class='nice-list'>
                                    <li>
                                <p>Lecture Topic : {tutor[0]} </p>
                        <p>Lecture Delivery Date : {tutor[1]}</p>
                        <p>Starting Time : {tutor[2]} </p>
                        <p>Lecture Duration will be : {tutor[3]} Hour</p>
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

export default InstructorLectureElement