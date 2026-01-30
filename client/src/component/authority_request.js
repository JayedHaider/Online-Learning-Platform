import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const AuthorityRequestElement = ()=>{
    //const [TutorDetails,setTutorDetails] = useState([]);
    const location = useLocation();
    //const CurrentTutorData = location.state && location.state.CurrentTutorData;
    //console.log(CurrentTutorData);
    //TutorDetails = CurrentTutorData;
    const [Test, setTest] = useState('');
    arr = location.state && location.state.Authority;
    //setTutorDetails(CurrentTutorData);
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    const Redirect = redirect();
    const AcceptClick = async (Student_ID, Course_ID) => {
        //e.preventDefault();
        const S_ID = Student_ID;
        const C_ID = Course_ID;
        //const Amount = Money
        //setTest(Test +1);
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Authorityresponse', {
                S_ID,
                C_ID
            });
            arr = res.data;
            console.log(res.data);
            console.log("ABOVE RESPONSE DATA");
            console.log(arr);
            //this.setState({ someValue: 'new value' });
            //setTest(Test +1); 
            navigate('/Update');
            
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //console.log(Test);
            //navigate('/Update')
            //const courseData = res.data[0];
            //console.log(courseData,"THIS IS COURSEDATA");
            //navigate('/course',{state : {courseData} } )
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const RejectClick = async (Student_ID, Course_ID) => {
        //e.preventDefault();
        const S_ID = Student_ID;
        const C_ID = Course_ID;
        //const Amount = Money
        //setTest(Test +1);
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Authorityreject', {
                S_ID,
                C_ID
            });
            arr = res.data;
            console.log(res.data);
            console.log("ABOVE RESPONSE DATA");
            console.log(arr);
            //this.setState({ someValue: 'new value' });
            //setTest(Test +1); 
            navigate('/Update');
            
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //console.log(Test);
            //navigate('/Update')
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
                    <h1>Course Joining  Request</h1>
                </div>
                    <div className='blockquote'>
                        {arr.map((tutor)=>(
                            <div className='blockquote'>
                                <ul class='nice-list'>
                                    <li>
                                <p>Student ID : {tutor[0]} </p>
                        <p>Name : {tutor[1]}</p>
                        <p>Joining on Course ID : {tutor[2]} </p>
                        <p>Course Title : {tutor[3]} </p>
                        <p>Registration Fee : {tutor[4]} BDT</p>
                        <p>Given Payment : {tutor[5]} BDT</p>
                        <button type="button" onClick = {() => AcceptClick(tutor[0], tutor[2])} className='styled-button'>
                            <b>Accept</b>
                        </button>
                        <button type="button" onClick = {() => RejectClick(tutor[0], tutor[2])} className='styled-button'>
                            <b>Reject</b>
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

export default AuthorityRequestElement