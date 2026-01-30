import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const InstructorCurrentStudentDetailsElement = ()=>{
    //const [TutorDetails,setTutorDetails] = useState([]);
    const location = useLocation();
    //const CurrentTutorData = location.state && location.state.CurrentTutorData;
    //console.log(CurrentTutorData);
    //TutorDetails = CurrentTutorData;
    const [Test, setTest] = useState('');
    arr = location.state && location.state.CurrentStudentData;
    //setTutorDetails(CurrentTutorData);
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    const Redirect = redirect();
    const EndClick = async (Student_ID, Instructor_ID) => {
        //e.preventDefault();
        const S_ID = Student_ID;
        const I_ID = Instructor_ID;
        //const I_ID = Instructor_ID;
        //const Amount = Money
        //setTest(Test +1);
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Instructorendtutoring', {
                S_ID,
                I_ID
            });
            //arr = res.data;
             console.log(res.data);
             //const Questiondata = res.data;
             //console.log("ABOVE RESPONSE DATA");
            //console.log(arr);
            //this.setState({ someValue: 'new value' });
            //setTest(Test +1); 
            //navigate('/instrucorquestion', {state : {Questiondata} });
            
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //console.log(Test);
            navigate('/Update');
            //const courseData = res.data[0];
            //console.log(courseData,"THIS IS COURSEDATA");
            //navigate('/course',{state : {courseData} } )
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
            setTest(e.target.value);
            console.log(Test);
           console.log("IN BACK FUNCTION");
           navigate(-1);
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
                    <h1>Your Current Student Information</h1>
                </div>
                    <div className='blockquote'>
                        {arr.map((tutor)=>(
                            <div className='blockquote'>
                                <ul class='nice-list'>
                                    <li>
                                <p>Student Id : {tutor[0]} </p>
                        <p>Instructor Id : {tutor[1]}</p>
                        <p>Student Name : {tutor[2]} </p>
                        <p>Email : {tutor[3]} </p>
                        <p>Institution : {tutor[4]} </p>
                        <p>Monthly Salary : {tutor[7]} </p>
                        <button type="button" onClick = {() => EndClick(tutor[0],tutor[1])} className='styled-button'>
                            <b>End This Tutoring</b>
                        </button>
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

export default InstructorCurrentStudentDetailsElement