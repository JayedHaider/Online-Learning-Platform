import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';


const  GuardianDash = () => {
    //const [Course, setCourse] = useState('');
    //const [Tution, setTution] = useState('');
    //const [I_ID, setI_ID] = useState(0);
    const location = useLocation();
     const GuardianData = location.state && location.state.GuardianData;
     console.log(GuardianData);
     console.log(GuardianData.firstName);
    //const G_ID = GuardianData[0];
    //const S_ID =  userData[0];
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    //console.log(userData);
    
    /*const RequestClick = async (e) => {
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
    };*/
    const GuardianResultClick = async (e) => {
     /*   e.preventDefault();
        //const I_ID = InstructorData[0]; 
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Guardianresult', {
                G_ID
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            const GuardianResultData = res.data;

            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/guardianresult',{state : {GuardianResultData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }*/
    };
    const GuardianReplyClick = async (e) => {
       /* e.preventDefault();
        //const I_ID = InstructorData[0]; 
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Guardianreply', {
                G_ID
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            const GuardianReplyData = res.data;

            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/guardianreply',{state : {GuardianReplyData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }*/
    };
    const ConcernClick = async (e) => {
      /*  e.preventDefault();
        try { 
            const cou = -1; 
           //console.log("IN BACK FUNCTION");
           navigate('/guardianconcern' ,{state : {G_ID} })
           //Redirect("/dashboard");
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }*/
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
                        <p>Guardian id : {GuardianData.id} </p>
                        <p>First Name : {GuardianData.firstName}</p>
                        <p>Last Name : {GuardianData.lastName} </p>
                        
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {GuardianResultClick} className='styled-button'>
                            <b>See Your child's Recent Result</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {GuardianReplyClick} className='styled-button'>
                            <b>See The Reply of Your Concerns</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {ConcernClick}className='styled-button'>
                            <b>Post your Concern</b>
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
    

export default GuardianDash