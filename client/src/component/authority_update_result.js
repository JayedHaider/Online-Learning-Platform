import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const AuthorityUpdateResultElement  = () => {
    const [R_ID, setR_ID] = useState('');
    const [Title, setTitle] = useState('');
    const [T_mark, setT_mark] = useState('');
    const [O_mark, setO_mark] = useState('');
    //const [Institution, setInstitution] = useState('');
    const [Remark, setRemark] = useState('');
    const[S_ID, setS_ID] = useState('');
    //const [Duration,setDuration] = useState('');
    //const [Guardian,setGuardian] = useState('');
    //const [Standard,setStandard] = useState('');
    //const [Username,setUsername] = useState('');
    //const [Newpass,setNewpass] = useState('');

    const location = useLocation();
    //const userData = location.state && location.state.userData;
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    //console.log(userData);
    const SubmitClick = async (e) => {
        e.preventDefault();
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/Authorityupdateresult', {
                S_ID,
                R_ID,
                Title,
                T_mark,
                O_mark,
                Remark
            });
            navigate('/congratulate')
          //navigate('/Course',{state : {userData} } )
            console.log(res);
           // const courseData = res.data[0];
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
                    <div className='blockquote'>
                        <h2>RESULT UPDATE FORM </h2>
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Student Id'
                            onChange={(e) => {
                                setS_ID(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Result Id'
                            onChange={(e) => {
                                setR_ID(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Title Of Result'
                            onChange={(e) => {
                                setTitle(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Total Marks For The Exam'
                            onChange={(e) => {
                                setT_mark(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Obtained Mark Of the Student'
                            onChange={(e) => {
                                setO_mark(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter The Remarks of The result'
                            onChange={(e) => {
                                setRemark(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {SubmitClick} className='styled-button'>
                            <b>SUBMIT</b>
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
export default AuthorityUpdateResultElement