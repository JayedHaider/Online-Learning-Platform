import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';


const  InstructorDash = () => {
    const [Course, setCourse] = useState('');
    const [Tution, setTution] = useState('');
    //const [I_ID, setI_ID] = useState(0);
    const location = useLocation();
    const InstructorData = location.state && location.state.InstructorData;
    //const S_ID =  userData[0];
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    //console.log(userData);
    
    const RequestClick = async (e) => {
        e.preventDefault();
        const id = InstructorData[0]; 
        let I_ID = id;
        console.log(id);
        //setI_ID(id);
        console.log(I_ID);
        try {
            const res = await axios.post('http://127.0.0.1:3001/Instructorrequest', {
                I_ID
            });
            const Instructor = res.data;
           //const use = 1;
            //console.log(InstructorData);
          navigate('/instructorrequest',{state : {Instructor} } )
          //navigate('/Dashboard',{state : {use} } )
          console.log(res);
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };

    const CurrentCourseClick = async (e) => {
        e.preventDefault();
        const id = InstructorData[0]; 
        let I_ID = id;
        console.log(id);
        //setI_ID(id);
        console.log(I_ID);
        try {
            const res = await axios.post('http://127.0.0.1:3001/Instructorcurrentcourse', {
                I_ID
            });
            const CurrentCourse = res.data;
           //const use = 1;
            //console.log(InstructorData);
          navigate('/instructorcurrentcourse',{state : {CurrentCourse} } )
          //navigate('/Dashboard',{state : {use} } )
          console.log(res);
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const CurrentStudentClick = async (e) => {
        e.preventDefault();
        const id = InstructorData[0]; 
        let I_ID = id;
        console.log(id);
        //setI_ID(id);
        console.log(I_ID);
        try {
            const res = await axios.post('http://127.0.0.1:3001/Instructorcurrentstudent', {
                I_ID
            });
            const CurrentStudent = res.data[0];
           //const use = 1;
            //console.log(InstructorData);
          navigate('/instructorcurrentstudent',{state : {CurrentStudent} } )
          //navigate('/Dashboard',{state : {use} } )
          console.log(res);
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const InstructorLectureClick = async (e) => {
        e.preventDefault();
        const I_ID = InstructorData[0]; 
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Instructorlecture', {
                I_ID
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            const IntructorLectureData = res.data;

            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/instructorlecture',{state : {IntructorLectureData} } )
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
            < div className='page-content'>
                <div className = "page-header">
                    <h1>WELCOME TO Dashboard</h1>
                </div>
                <div className = "blockquote">
                    <h1>Personal Information</h1>
                </div>
                    <div className='blockquote'>
                        <p>Instructor id : {InstructorData[0]} </p>
                        <p>Name : {InstructorData[1]}</p>
                        <p>Experience : {InstructorData[2]} Years</p>
                        <p>Monthly Salary : {InstructorData[3]} BDT</p>
                        <p>Rating : {InstructorData[4]}</p>
                        <p>Email : {InstructorData[5]}</p>
                        <p>Age : {InstructorData[6]} Year</p>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {RequestClick} className='styled-button'>
                            <b>See Tuition Requests</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {CurrentCourseClick} className='styled-button'>
                            <b>See Courses You Are Teaching</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {CurrentStudentClick} className='styled-button'>
                            <b>See Students You Are Currently Teaching</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {InstructorLectureClick} className='styled-button'>
                            <b>See Your Upcoming Lectures </b>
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
    

export default InstructorDash