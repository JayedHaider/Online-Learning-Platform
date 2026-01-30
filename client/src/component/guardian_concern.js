import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import { useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
//import {setL}
const  GuardianConcern = () => {
    const [Question, setQuestion] = useState('');
    const [Title, setTitle] = useState('');
    const location = useLocation();
    const G_ID = location.state && location.state.G_ID;
    const navigate = useNavigate();
    
    const SubmitClick = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://127.0.0.1:3001/Guardianconcern', {
                G_ID,
                Question,
                Title
            });
           // const GuardianData = res.data[0];
           //const use = 1;
            //console.log(GuardianData);
          navigate('/Update');
          //navigate('/Dashboard',{state : {use} } )
          console.log(res);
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
                <div className = "page-header">
                    <h1>Opinion Post Form</h1>
                </div>
                <form action='' className='form-input'>
                    <div className='styled-input'>
                        <input
                            type='email'
                            className='input-control'
                            id='email'
                            placeholder='Enter The Topic of Your Concern'
                            onChange={(e) => {
                                setTitle(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='email'
                            className='input-control'
                            id='password'
                            placeholder='Enter Your Concern'
                            onChange={(e) => {
                                setQuestion(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick={SubmitClick} className='styled-button'>
                            <b>SUBMIT</b>
                        </button>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {BackClick} className='styled-button'>
                            <b>Back</b>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
export default GuardianConcern