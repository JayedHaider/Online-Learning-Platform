import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const CourseElement = ()=>{
    const location = useLocation();
    //const courseData = location.state && location.state.courseData;
    //const use = location.state && location.state.use;
     arr = location.state && location.state.courseData;
    const navigate = useNavigate();
    const Redirect = redirect();

    const [Course, setCourse] = useState('');
    const CourseSearchClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Searchcourse', {
                Course
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const courseData = res.data[0];
            const SearchcourseData = res.data;
            //console.log(courseData,"THIS IS COURSEDATA");
            navigate('/searchcourse',{state : {SearchcourseData} } )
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
                    <h1>Course Information</h1>
                </div>
                <div className = "blockquote">
                    <h3> Search Course Information By Name</h3>
                </div>
                <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Course Title To Search'
                            onChange={(e) => {
                                setCourse(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {CourseSearchClick} className='styled-button'>
                            <b>Submit</b>
                        </button>
                    </div>
                    <div className = "blockquote">
                    <h2> Course Info</h2>
                </div>

                   {/* <div className='blockquote'>
                        <p>Course id : {courseData[0]} </p>
                        <p>Course Name: {courseData[1]}</p>
                        <p>Total Enrollment : {courseData[2]} </p>
                        <p>Course Starting : {courseData[3]} </p>
                        <p>Registration Fees : {courseData[4]} </p>
                        <p>Total Class : {courseData[5]} </p>
    </div>*/}
                    <div className='blockquote'>
                        {arr.map((tutor)=>(
                            <div className='blockquote'>
                                <ul class='nice-list'>
                                    <li>
                                <p>Course Id : {tutor[0]} </p>
                        <p>Course Name : {tutor[1]}</p>
                        <p>Total Enrollment In This Course: {tutor[2]} </p>
                        <p>Course Starting Date : {tutor[3]} </p>
                        <p>Full Registration Fees : {tutor[4]} BDT</p>
                        <p>Total Classes in This Course : {tutor[5]}</p>
                        <p>Duration Will be: {tutor[6]} Months</p>                         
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

export default CourseElement