import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';
let arr = [];
const TutorElement = ()=>{
    const location = useLocation();
    //const TutionData = location.state && location.state.TutionData;
    arr = location.state && location.state.TutionData;
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    //const Redirect = redirect();
    const [Name, setName] = useState('');
    const InstructorSearchClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Searchinstructor', {
                Name
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const courseData = res.data[0];
            const SearchinstructorData = res.data;
            //console.log(courseData,"THIS IS COURSEDATA");
            navigate('/searchinstructor',{state : {SearchinstructorData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const BackClick = async (e) => {
        e.preventDefault();
        try { 
           // const cou = -1; 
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
                    <h1>Tutor Information</h1>
                </div>
                <div className = "blockquote">
                    <h3> Search Instructor Information By Name</h3>
                </div>
                <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Instructor Name To Search'
                            onChange={(e) => {
                                setName(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {InstructorSearchClick} className='styled-button'>
                            <b>Submit</b>
                        </button>
                    </div>
                    <div className = "blockquote">
                    <h2> Instructor Info</h2>
                </div>
                    {/*<div className='blockquote'>
                        <p>Instructor id : {TutionData[0]} </p>
                        <p>Instructor Name: {TutionData[1]}</p>
                        <p>EXperience In Tutoring : {TutionData[2]}  Years </p>
                        <p>Instructor Rating: {TutionData[4]}</p>
                        <p>Instructor Email: {TutionData[5]}</p>
                        <p>Instructor Age: {TutionData[6]}</p>
    </div>*/}
                     <div className='blockquote'>
                        {arr.map((tutor)=>(
                            <div className='blockquote'>
                                <ul class='nice-list'>
                                    <li>
                            <p>Instructor id : {tutor[0]} </p>
                        <p>Instructor Name : {tutor[1]}</p>
                        <p>EXperience In Tutoring : {tutor[2]} Years </p>
                        <p> Instructor Rating : {tutor[4]} </p>
                        <p> Instructor Email Id: {tutor[5]} Marks</p>
                        <p>Instructor Age: {tutor[6]}</p>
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

export default TutorElement