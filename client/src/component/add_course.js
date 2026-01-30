import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

const AddCourseElement = ()=>{
    const location = useLocation();
    //const ExamData = location.state && location.state.ExamData;
    //const use = location.state && location.state.use;
    const [Course, setCourse] = useState('');
    const [S_ID, setS_ID] = useState('');
    const [Amount, setAmount] = useState('');
    const navigate = useNavigate();
    const Redirect = redirect();
    const SubmitClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Addcourse', {
                S_ID,
                Course,
                Amount
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
           // const ResultData = res.data;

            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/Update');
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
                    <h1>Exam Information</h1>
                </div>
                <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Tutor'
                            placeholder='Enter Your Student Id'
                            onChange={(e) => {
                                setS_ID(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Tutor'
                            placeholder='Enter Course Id'
                            onChange={(e) => {
                                setCourse(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Tutor'
                            placeholder='Enter Your Payment Amount'
                            onChange={(e) => {
                                setAmount(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {SubmitClick}className='styled-button'>
                            <b>Submit</b>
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

export default AddCourseElement