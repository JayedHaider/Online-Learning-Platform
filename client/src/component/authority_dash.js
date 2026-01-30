import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';


const  AuthorityDash = () => {
    const [Course, setCourse] = useState('');
    const [Tution, setTution] = useState('');
    //const [I_ID, setI_ID] = useState(0);
    const location = useLocation();
    const AuthorityData = location.state && location.state.AuthorityData;
    //const S_ID =  userData[0];
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    //console.log(userData);
    
    const RequestClick = async (e) => {
        e.preventDefault();
        //const id = InstructorData[0]; 
        //let I_ID = id;
        //console.log(id);
        //setI_ID(id);
        //console.log(I_ID);
        try {
            const res = await axios.post('http://127.0.0.1:3001/Authorityrequest', {
    
            });
            const Authority = res.data;
           //const use = 1;
            //console.log(InstructorData);
          navigate('/authorityrrequest',{state : {Authority} } )
          //navigate('/Dashboard',{state : {use} } )
          console.log(res);
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AuthorityCourseClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Authoritycourse', {
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const courseData = res.data[0];
            const AuthoritycourseData = res.data;
            //console.log(courseData,"THIS IS COURSEDATA");
            navigate('/authoritycourse',{state : {AuthoritycourseData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AuthorityStudentClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Authoritystudent', {
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const courseData = res.data[0];
            const AuthoritystudentData = res.data;
            //console.log(courseData,"THIS IS COURSEDATA");
            navigate('/authoritystudent',{state : {AuthoritystudentData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AuthorityInstructorClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Authorityinstructor', {
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const courseData = res.data[0];
            const AuthorityinstructorData = res.data;
            //console.log(courseData,"THIS IS COURSEDATA");
            navigate('/authorityinstructor',{state : {AuthorityinstructorData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    /*const CurrentCourseClick = async (e) => {
        e.preventDefault();
        //const id = InstructorData[0]; 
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
    };*/
    const AuthorityForumClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Authorityforum', {
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const courseData = res.data[0];
            const AuthorityforumData = res.data;
            //console.log(courseData,"THIS IS COURSEDATA");
            navigate('/authorityforum',{state : {AuthorityforumData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AuthorityStatisticsClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Authoritystatistics', {
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const courseData = res.data[0];
            const AuthoritystatisticsData = res.data[0];
            //console.log(courseData,"THIS IS COURSEDATA");
            navigate('/authoritystatistics',{state : {AuthoritystatisticsData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AuthorityUpdateSalary = async (e) => {
        e.preventDefault();
        try { 
            const cou = -1; 
           console.log("IN BACK FUNCTION");
           navigate('/authorityupdatesalary');
           //Redirect("/dashboard");
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AuthorityUpdateResult = async (e) => {
        e.preventDefault();
        try { 
            const cou = -1; 
           console.log("IN BACK FUNCTION");
           navigate('/authorityupdateresult');
           //Redirect("/dashboard");
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AuthorityRemoveStudent = async (e) => {
        e.preventDefault();
        try { 
            const cou = -1; 
           console.log("IN BACK FUNCTION");
           navigate('/authorityremovestudent');
           //Redirect("/dashboard");
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AuthorityRemoveInstructor = async (e) => {
        e.preventDefault();
        try { 
            const cou = -1; 
           console.log("IN BACK FUNCTION");
           navigate('/authorityremoveinstructor');
           //Redirect("/dashboard");
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AuthorityRemoveCourse = async (e) => {
        e.preventDefault();
        try { 
            const cou = -1; 
           console.log("IN BACK FUNCTION");
           navigate('/authorityremovecourse');
           //Redirect("/dashboard");
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const AuthorityDeletedStudent = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Authoritydeletedstudent', {
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const courseData = res.data[0];
            const AuthorityDeletedStudentData = res.data;
            //console.log(courseData,"THIS IS COURSEDATA");
            navigate('/authoritydeletedstudent',{state : {AuthorityDeletedStudentData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const CreateCourseClick = async (e) => {
        e.preventDefault();
        try { 
            const cou = -1; 
           console.log("IN BACK FUNCTION");
           navigate('/createcourse');
           //Redirect("/dashboard");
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
                        <p>Employee id : {AuthorityData[0]} </p>
                        <p>Name : {AuthorityData[1]}</p>
                        <p>Job_ID : {AuthorityData[2]} </p>
                        <p>Monthly Salary : {AuthorityData[3]} BDT</p>
                        <p>Email : {AuthorityData[4]}</p>
                        <p>Join Date : {AuthorityData[5]}</p>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {RequestClick}className='styled-button'>
                            <b>See Course Join Requests</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {CreateCourseClick} className='styled-button'>
                            <b>Start A New Course</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AuthorityCourseClick} className='styled-button'>
                            <b>See All the Current Course</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AuthorityStudentClick} className='styled-button'>
                            <b>See All the Current Student Info</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AuthorityInstructorClick} className='styled-button'>
                            <b>See All the Current Instructors Info</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AuthorityForumClick} className='styled-button'>
                            <b>See All the Unanswered Question Of Guardian</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AuthorityUpdateSalary} className='styled-button'>
                            <b>Update Instructor Salary</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AuthorityUpdateResult} className='styled-button'>
                            <b>Update Student Result</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AuthorityStatisticsClick} className='styled-button'>
                            <b>See Current Statics of revenue</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AuthorityRemoveStudent} className='styled-button'>
                            <b>Remove A Student</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AuthorityRemoveCourse} className='styled-button'>
                            <b>Remove A Course</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AuthorityRemoveInstructor} className='styled-button'>
                            <b>Remove An Instructor</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {AuthorityDeletedStudent} className='styled-button'>
                            <b>See All the Deleted Students</b>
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
    

export default AuthorityDash