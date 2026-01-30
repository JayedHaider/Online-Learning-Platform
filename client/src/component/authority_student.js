import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const AuthorityStudentElement = ()=>{
    const location = useLocation();
    //const courseData = location.state && location.state.courseData;
    //const use = location.state && location.state.use;
    const [Name, setName] = useState('');
     arr = location.state && location.state.AuthoritystudentData;
    const navigate = useNavigate();
    const Redirect = redirect();
    const StudentSearchClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Searchstudent', {
                Name
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const courseData = res.data[0];
            const SearchstudentData = res.data;
            //console.log(courseData,"THIS IS COURSEDATA");
            navigate('/searchstudent',{state : {SearchstudentData} } )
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
                    <h1> All Student Information</h1>
                </div>
                <div className = "blockquote">
                    <h3> Search Student Information By Name</h3>
                </div>
                <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Student Name To Search'
                            onChange={(e) => {
                                setName(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {StudentSearchClick} className='styled-button'>
                            <b>Submit</b>
                        </button>
                    </div>
                    <div className = "blockquote">
                    <h2> Student Info</h2>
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

export default AuthorityStudentElement