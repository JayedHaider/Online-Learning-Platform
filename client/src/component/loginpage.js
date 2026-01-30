 /*import { useState } from 'react';
import '../style.css' 
 import axios from "axios";
 import { Link } from 'react-router-dom';




export default function Test(){

    
    const[name , setname] = useState('') ;


    const [Password,setPassword]=useState('')
    const [passConfirmation,setPassConfirmation]=useState('')
    const [wrongUser,setWrongUser] = useState('')
    const [user,setUser] = useState();   



const handleClick =async ()=>{


    try {
       // console.log(email) ;
        console.log("in function") ; 

        const res=await axios.post('127.0.0.1:3001/login',{
            user,
            Password
        });
        console.log(res);
       
}
catch(err)
{
    console.log(err);
}
};


return(

<div className='d-flex justify-content-center align-items-center bg-primary vh-100'>
<div className='bg-white p-3 rounded w-25'>
    <form action=''>
        <div className='mb-3'>
            <input type='email' className='form-control' id='email' placeholder='Enter email' onChange={(e)=>{setUser(e.target.value)}}/>
        </div>
        <div className='mb-3'>
            <input type='password' className='form-control' id='password' placeholder='Enter password' onChange={(e)=>{setPassword(e.target.value)}}/>
        </div>
        <div className='text-center'>
            <button onClick={handleClick} className='btn btn-success w-50'><b>LOG IN</b></button>
            <p></p>
            <div>Or,I don't have any account .</div>
        </div>
    </form>
</div>
</div>
);
}*/


// const handleClick =async ()=>{
//     //const response=axios.get('127.0.0.1:3001/user/')
//     //setData(response);

//     try {
//        // console.log(email) ;
//         console.log("in function") ; 
//         // const UsernameInput = document.getElementById('email');
//         // const PasswordInput = document.getElementById('password');
//         // const outputDiv= document.getElementById('output');
//         const res = await fetch('http://localhost:3000/?', {
//             method: 'POST',
//             headers: {
//                 'Accept': 'application/json',
//                 'Content-Type': 'application/json'
//             },
//             //body: JSON.stringify(user)
             
//         })
// }
// catch(err)
// {
//     console.log(err);
// }
// }





/*import React from 'react';
import { Link } from 'react-router-dom';

function Login() {
    return (
        <div className='d-flex justify-content-center align-items-center bg-primary vh-100'>
            <div className='bg-white p-3 rounded w-25'>
                <form action=''>
                    <div className='mb-3'>
                        <label htmlFor='email'><strong> Email : </strong></label>
                        <input type='email' className='form-control' id='email' placeholder='Enter email' />
                    </div>
                    <div className='mb-3'>
                        <label htmlFor='password'><strong> Password: </strong></label>
                        <input type='password' className='form-control' id='password' placeholder='Enter password'/>
                    </div>
                    <div className='text-center'>
                        <button className='btn btn-success w-50'><b>LOG IN</b></button>
                        <p></p>
                        <div>Or,I don't have any account .</div>
                        <Link to='/Signup'className='btn btn-default border w-50 bg-light text-decoration-none'><b>SIGN-UP</b></Link>
                    </div>
                </form>
            </div>
        </div>
    );
}
export default Login;*/



/*import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../style.css';

export default function Test() {
    const [name, setName] = useState('');
    const [Password, setPassword] = useState('');
    const [passConfirmation, setPassConfirmation] = useState('');
    const [wrongUser, setWrongUser] = useState('');
    const [user, setUser] = useState('');

    const handleClick = async (e) => {
        e.preventDefault();
        try {
            console.log(1);
             const res = await axios.post('http://127.0.0.1:3001/login', {
                 user,
                 Password
             });
             //console.log(res);
            
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className='d-flex justify-content-center align-items-center bg-primary vh-100'>
            <div className='bg-white p-3 rounded w-25'>
                <form action=''>
                    <div className='mb-3'>
                        <input
                            type='text/plain'
                            className='form-control'
                            id='email'
                            placeholder='Enter email'
                            onChange={(e) => {
                                setUser(e.target.value);
                            }}
                        />
                    </div>
                    <div className='mb-3'>
                        <input
                            type='password'
                            className='form-control'
                            id='password'
                            placeholder='Enter password'
                            onChange={(e) => {
                                setPassword(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button onClick={handleClick} className='btn btn-success w-50'>
                            <b>LOG IN</b>
                        </button>
                        <p></p>
                        <div>Or, I don't have an account.</div>
                    </div>
                </form>
            </div>
        </div>
    );
}*/


/*import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import '../style.css';

export default function Test() {
    const [user, setUser] = useState('');
    const [password, setPassword] = useState('');

    const handleClick = async (e) => {
        e.preventDefault();  // Prevent default form submission
        try {
            console.log(user)
            console.log(password)
            const res = await axios.post('http://127.0.0.1:3001/login', {
                user,
                password
            });
            // console.log(res);
            // TODO: Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            console.log(err);
            // TODO: Show an error message to the user
        }
    };

    return (
        <div className='d-flex justify-content-center align-items-center bg-primary vh-100'>
            <div className='bg-white p-3 rounded w-25'>
                <form action=''>
                    <div className='mb-3'>
                        <input
                            type='email'
                            className='form-control'
                            id='email'
                            placeholder='Enter email'
                            onChange={(e) => {
                                setUser(e.target.value);
                            }}
                        />
                    </div>
                    <div className='mb-3'>
                        <input
                            type='password'
                            className='form-control'
                            id='password'
                            placeholder='Enter password'
                            onChange={(e) => {
                                setPassword(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick={handleClick} className='btn btn-success w-50'>
                            <b>LOG IN</b>
                        </button>
                        <p></p>
                    </div>
                </form>
            </div>
        </div>
    );
}*/


import React, { useState } from 'react';
import axios from 'axios';
import '../style.css';
import { useNavigate} from 'react-router-dom';
//import {setL}
export default function Test() {
    const [user, setUser] = useState('');
    const [password, setPassword] = useState('');
    
    const navigate = useNavigate();
    
    const handleClick = async (e) => {
        const send_data = {user, password}
        //const send_data1 = JSON.stringify(send_data)
        e.preventDefault();
        try {
            const res = await axios.post(/*'http://127.0.0.1:3001/login'*/'http://localhost:8080/guardian/data',send_data,{
                //user,
                //password
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const userData = res.data[0];
           //const use = 1;
            console.log(userData);
          navigate('/Dashboard',{state : {userData} } )
          //navigate('/Dashboard',{state : {use} } )
          console.log(res);
            // Handle the response. Like storing token, navigating, etc.
        } catch (err) {
            window.alert('Sorry, Username And password didnot Match');
            console.log(err.response ? err.response.data : err.message);
            // Show an error message to the user
        }
    };
    const signClick = async (e) => {
        e.preventDefault();
        try {
            
          navigate('/sign')
          //navigate('/Dashboard',{state : {use} } )
          //console.log(res);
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
                    <h1>WELCOME TO HOMEPAGE</h1>
                </div>
                <form action='' className='form-input'>
                    <div className='styled-input'>
                        <input
                            type='email'
                            className='input-control'
                            id='email'
                            placeholder='Enter Username'
                            onChange={(e) => {
                                setUser(e.target.value);
                            }}
                        />
                    </div>
                    <div className='styled-input'>
                        <input
                            type='password'
                            className='input-control'
                            id='password'
                            placeholder='Enter password'
                            onChange={(e) => {
                                setPassword(e.target.value);
                            }}
                        />
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick={handleClick} className='styled-button'>
                            <b>LOG IN</b>
                        </button>
                    </div>
                    <div className='emphasized'>
                      <p> Don't Have An Account?</p>
                    </div>
                    <div className='text-center'>
                        <button type="button" onClick={signClick} className='styled-button'>
                            <b>Sign Up</b>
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

