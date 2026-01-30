import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const CreateCourseElement  = () => {
    const [Cid, setCid] = useState('');
    const [C_Name, setC_Name] = useState('');
    const [Date, setDate] = useState('');
    const [Fees, setFees] = useState('');
    //const [Institution, setInstitution] = useState('');
    const [Class, setClass] = useState('');
    const [Duration,setDuration] = useState('');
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
            const res = await axios.post('http://127.0.0.1:3001/Createcourse', {
                Cid,
                C_Name,
                Date,
                Fees,
                Class,
                Duration
            });
            navigate('/congratulate')
          //navigate('/Course',{state : {userData} } )
            //console.log(res);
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
                        <h2>NEW COURSE FORM </h2>
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Unique Course Id'
                            onChange={(e) => {
                                setCid(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter New Course Name'
                            onChange={(e) => {
                                setC_Name(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Starting Date of the Course'
                            onChange={(e) => {
                                setDate(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Registration Fee for the Course'
                            onChange={(e) => {
                                setFees(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Total Class of the Course'
                            onChange={(e) => {
                                setClass(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='text'
                            className='input-control'
                            id='Course'
                            placeholder='Enter Duration of the Course(In Months)'
                            onChange={(e) => {
                                setDuration(e.target.value);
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
export default CreateCourseElement