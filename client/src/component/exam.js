import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const ExamElement = ()=>{
    const location = useLocation();
    //const ExamData = location.state && location.state.ExamData;
    arr = location.state && location.state.ExamData;
    //const use = location.state && location.state.use;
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
                    <h1>Exam Information</h1>
                </div>
                <div className='blockquote'>
                        {arr.map((tutor)=>(
                            <div className='blockquote'>
                                <ul className='nice-list'>
                                    <li className='ul.custom-list li'>
                                <p>Tentative Exam Date : {tutor[0]} </p>
                        <p>Exam will be started on : {tutor[1]}</p>
                        <p>Exam will be taken on Course : {tutor[2]} </p>
                        <p>Exam Duration will be : {tutor[3]} </p>
                        <p>Exam will be taken on : {tutor[4]} Marks</p>
                        <p></p>
                        <p></p>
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

export default ExamElement