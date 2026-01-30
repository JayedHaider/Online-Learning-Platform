import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

let arr = [];
const AuthorityForumElement = ()=>{
    const location = useLocation();
    //const courseData = location.state && location.state.courseData;
    //const use = location.state && location.state.use;
     arr = location.state && location.state.AuthorityforumData;
    const navigate = useNavigate();
    const Redirect = redirect();
    const [Answer, setAnswer] = useState('');
    const [QNO, setQNO] = useState('');
    const [Course, setCourse] = useState('');
    const AnswerClick = async (Question_ID, Answer) => {
        //e.preventDefault();
        const Q_ID = Question_ID;
        const Ans = Answer;
        //const Amount = Money
        //setTest(Test +1);
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Authorityforumanswer', {
                Q_ID,
                Ans
            });
            //arr = res.data;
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
                    <h1> All Question Information</h1>
                </div>
                    <div className='blockquote'>
                        {arr.map((tutor)=>(
                            <div className='blockquote'>
                                <ul class='nice-list'>
                                    <li>
                                <p>Question Number : {tutor[0]} </p>
                        <p>Question : {tutor[1]}</p>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Answer To The Question'
                            onChange={(e) => {
                                setAnswer(e.target.value);
                            }}
                        />
                        <button type="button" onClick = {() => AnswerClick(tutor[0], Answer)} className='styled-button'>
                            <b>Submit</b>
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

export default AuthorityForumElement