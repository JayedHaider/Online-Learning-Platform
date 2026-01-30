import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const Congo = ()=>{
    const location = useLocation();
    const navigate = useNavigate();
    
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
                    <div className='blockquote'>
                        <h1> Congratulations!!</h1>
                        <h3> You Have Successfully Signed Up</h3>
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

export default Congo