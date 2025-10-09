
import React from 'react';
import { useNavigate } from 'react-router-dom';

import { useRef } from 'react';
import { toast } from 'react-toastify';

import {
    MDBBtn,
    MDBContainer,
    MDBRow,
    MDBCol,
    MDBCard,
    MDBCardBody,
    MDBInput,
    MDBIcon,
    MDBCheckbox
}
    from 'mdb-react-ui-kit';


import "./Login.css"
import axios from 'axios';

// Login screen


const Login = () => {
    // refs:
    const emailRef = useRef()
    const passRef = useRef()


    // console.log("Email :", emailRef.current.value)
    // console.log(emailRef.current.value)
    const navigate = useNavigate()


    const Login = async () => {
        
        // let apiUrl = "http://localhost:1234/user/login"

        // let apiUrl = 'https://af88998a-d8be-40ab-a55e-f6b79f86bbae.e1-eu-north-azure.choreoapps.dev/user/login'
        let apiUrl =  'https://backend-user-auth.vercel.app/user/login'
        try {
            const res = await axios({
                method: "POST",
                url: apiUrl,
                data: {
                    userEmail: emailRef.current.value,
                    userPassword: passRef.current.value
                }
            })

            // console.log(res)
            toast("logged in Successfully")
            navigate("/")
            var encodeId = btoa(res.data.data._id)
            localStorage.setItem("UserId", encodeId)
        }

        catch (err) {
            console.log("Err :", err)
            // alert(error.response.data.message)
            toast.error(err.response.data.message)
        }



    }

    return (

        // <h1>
        //     Login
        // </h1>

        <div className='mainLogin'>
            <div className='LoginNav'>
                <h1 onClick={() => navigate("/")}>DashBoard</h1>
                <div>
                    {/* <>
                        <button id="check1234" onClick={() => { navigate("/Register") }}>SignUp</button>
                        <button id="check1234" onClick={() => { navigate("/Login") }}>Login</button>
                    </> */}

                </div>
            </div>


            <MDBContainer fluid>

                <MDBRow className='d-flex justify-content-center align-items-center h-100 frontLoginForm'>
                    <MDBCol col='12'>

                        <MDBCard className='bg-white my-5 mx-auto loginForm' style={{ borderRadius: '1rem', maxWidth: '500px' }}>
                            <MDBCardBody className='p-5 w-100 d-flex flex-column'>

                                <h2 className="fw-bold mb-2 text-center">LOGIN</h2>
                                <p className="text-white-50 mb-3 ">Please enter your login and password!</p>

                                <MDBInput wrapperClass='mb-4 w-100' label='Email address' id='formControlLg' type='email' size="lg" ref={emailRef} />
                                <MDBInput wrapperClass='mb-4 w-100' label='Password' id='formControlLg1' type='password' size="lg" ref={passRef} />

                                <p className="small mb-3 pb-lg-2"><a className="text-white-50 resetFont" onClick={() => navigate("/Reset")}  >Forgot password?</a></p>

                                <MDBCheckbox name='flexCheck' id='flexCheckDefault' className='mb-4' label='Remember password' />

                                <MDBBtn size='lg' onClick={Login}>
                                    Login
                                </MDBBtn>

                                <hr className="my-4" />

                                {/* <MDBBtn className="mb-2 w-100" size="lg" style={{ backgroundColor: '#dd4b39' }}>
                                    <MDBIcon fab icon="google" className="mx-2" />
                                    Sign in with google
                                </MDBBtn>

                                <MDBBtn className="mb-4 w-100" size="lg" style={{ backgroundColor: '#3b5998' }}>
                                    <MDBIcon fab icon="facebook-f" className="mx-2" />
                                    Sign in with facebook
                                </MDBBtn> */}
                                <div>
                                    <p className="mb-0 annoyingFont">Don't have an account? <a onClick={() => navigate("/Register")} style={{ cursor: "pointer" }} className="text-white-50 fw-bold signUpcheck">Sign Up</a></p>

                                </div>

                            </MDBCardBody>
                        </MDBCard>

                    </MDBCol>
                </MDBRow>

            </MDBContainer>

        </div>
    )

}


export default Login