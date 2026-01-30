import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { redirect } from 'react-router-dom';

const AuthorityStatisticsElement = ()=>{
    const location = useLocation();
    const AuthoritystatisticsData = location.state && location.state.AuthoritystatisticsData;
    //const use = location.state && location.state.use;
    const navigate = useNavigate();
    const Redirect = redirect();
    const Detailslick = async (e) => {
        e.preventDefault();
        //const S_ID = DueData[0];
       // const userData = location.state && location.state.userData;
        try {
            const res = await axios.post('http://127.0.0.1:3001/AuthorityDuedetails', {
                
            });
          //navigate('/Course',{state : {userData} } )
            console.log(res);
            //const CurrentTutorData = res.data[0];
            const AuthorityDueDetailsData = res.data;
            //console.log(TutionData,"THIS IS TutionDATA");
            navigate('/authorityduedetails',{state : {AuthorityDueDetailsData} } )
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
                    <h1>Statistical Information</h1>
                </div>
                <div className='blockquote'>
                        <h2>Total Earning is : {AuthoritystatisticsData[0]} Tk</h2>
                    </div>
                    <div className='blockquote'>
                        <h2>Total Due  Payment is : {AuthoritystatisticsData[1]} Tk</h2>
                    </div>
                    <div className='blockquote'>
                        <h2>Monthly Spending is  : {AuthoritystatisticsData[2]} Tk</h2>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick = {Detailslick}className='styled-button'>
                            <b>See Details of Due Payment</b>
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

export default AuthorityStatisticsElement