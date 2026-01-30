import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const ResultElement = ()=>{
    //const [TutorDetails,setTutorDetails] = useState([]);
    const location = useLocation();
    //const CurrentTutorData = location.state && location.state.CurrentTutorData;
    //console.log(CurrentTutorData);
    //TutorDetails = CurrentTutorData;
    arr = location.state && location.state.ResultData;
    //setTutorDetails(CurrentTutorData);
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
                    <h1>Recent Result Information</h1>
                </div>
                    <div className='blockquote'>
                        {arr.map((tutor)=>(
                            <div className='blockquote'>
                                <ul className='nice-list'>
                                    <li>
                                <p>Result Title : {tutor[0]} </p>
                        <p>Total Marks : {tutor[1]}</p>
                        <p>Obtained Mark : {tutor[2]} </p>
                        <p>Remarks : {tutor[3]} </p>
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

export default ResultElement