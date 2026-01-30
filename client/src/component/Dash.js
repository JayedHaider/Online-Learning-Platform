import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';


const  Dash = () => {
    const [Course, setCourse] = useState('');
    const [Tution, setTution] = useState('');
    const location = useLocation();
    const userData = location.state && location.state.userData;
    const S_ID =  userData[0];
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    //console.log(userData);
    const CourseClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Dashboard', {
               // Course
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const courseData = res.data[0];
            const courseData = res.data;
            console.log(courseData,"THIS IS COURSEDATA");
            navigate('/course',{state : {courseData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const TutorClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Tutor', {
               // Tution
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
           // const TutionData = res.data[0];
           const TutionData = res.data;
            console.log(TutionData,"THIS IS TutionDATA");
            navigate('/tutor',{state : {TutionData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
     
    const CurrentTutorClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/CurrentTutor', {
                S_ID
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            const CurrentTutionData = res.data[0];
            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/currenttutor',{state : {CurrentTutionData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const ExamClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Exam', {
                S_ID
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            const ExamData = res.data;

            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/exam',{state : {ExamData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const Duelick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Due', {
                S_ID
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            const DueData = res.data[0];

            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/due',{state : {DueData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const LectureClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Lecture', {
                S_ID
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            const LectureData = res.data;

            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/lecture',{state : {LectureData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const ResultClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Result', {
                S_ID
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            const ResultData = res.data;

            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/result',{state : {ResultData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AddCourseClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            
          //navigate('/Course',{state : {userData} } )
            //console.log(res);
            //const ResultData = res.data;

            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/addcourse' )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AddTutorClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            
          //navigate('/Course',{state : {userData} } )
            //console.log(res);
            //const ResultData = res.data;

            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/addtutor')
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const UserClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
          navigate('/userchange',{state : {userData} } )
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const PasswordClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
          navigate('/passwordchange',{state : {userData} } )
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
                <div className = "page-header">
                    <h1>WELCOME TO Dashboard</h1>
                </div>
                <div className = "blockquote">
                    <h1>Personal Information</h1>
                </div>
                    <div className='blockquote'>
                        <p>Student id : {userData[0]} </p>
                        <p> Student Name : {userData[1]}</p>
                        <p>E-MAIL : {userData[2]} </p>
                        <p>GENDER : {userData[3]}</p>
                        <p>INSTITUTION : {userData[4]}</p>
                        <p>Contact Number : {userData[5]}</p>
                        <p>Date Of Birth : {userData[6]}</p>
                        <p>Present Standard : {userData[7]}</p>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {CourseClick} className='styled-button'>
                            <b>SEE COURSES</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {TutorClick} className='styled-button'>
                            <b>See All Available  Tutors</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {UserClick} className='styled-button'>
                            <b>Change Username</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {PasswordClick} className='styled-button'>
                            <b>Change Password</b>
                        </button>
                    <div/>
                    <div className='text-center'>
                        <button type="button" onClick = {CurrentTutorClick} className='styled-button'>
                            <b>Current Tutors</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {ExamClick} className='styled-button'>
                            <b>See Your Upcoming Exams</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {Duelick} className='styled-button'>
                            <b>See Your Due Payment Details</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {LectureClick} className='styled-button'>
                            <b>See Your Lecture Schedule</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {ResultClick} className='styled-button'>
                            <b>See Your Result</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AddCourseClick} className='styled-button'>
                            <b>Register In COURSES</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AddTutorClick}className='styled-button'>
                            <b>Offer Tuition</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {BackClick} className='styled-button'>
                            <b>Back</b>
                        </button>
                    </div>
            </div>
        </div>
        </div>
    );
}
    

export default Dash