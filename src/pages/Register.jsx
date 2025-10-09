// Register screen
import React, { useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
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

import "./Resgister.css"


const Register = () => {

    const navigate = useNavigate()

    // Refs:
    const userRef = useRef()
    const numRef = useRef()
    const emailRef = useRef()
    const passRef = useRef()


    const isValidEmail = (email) => {



        // console.log(email)
        if (!email.includes("@")) return false

        const parts = email.split("@");

        if (parts.length !== 2) return false;


        const [name, domain] = parts;

        // console.log(name)

        if (name.length === 0 || domain.length === 0) return false;

        if (!domain.includes(".")) return false;

        const dotParts = domain.split(".");
        // const lastPart = dotParts[dotParts.length - 1];
        const [firstPart, lastPart] = dotParts

        if (lastPart.length < 2) return false;

        return true
    }

    const Register = async () => {


        var check = isValidEmail(emailRef.current.value)

        if (check) {

            // let apiUrl = "https://af88998a-d8be-40ab-a55e-f6b79f86bbae.e1-eu-north-azure.choreoapps.dev/user/register"
            let apiUrl =  'https://backend-user-auth.vercel.app/user/register'

            try {
                const res = await axios({
                    method: "POST",
                    url: apiUrl,
                    // data : {
                    //     todoInput : "Ahmed"
                    // }
                    data: {
                        userName: userRef.current.value,
                        userNum: numRef.current.value,
                        userEmail: emailRef.current.value,
                        userPass: passRef.current.value
                    }
                })
                // console.log(res)
                navigate("/")
                toast("User saved successfully")
            }
            catch (err) {
                console.log("Err :", err)
                // alert(error.response.data.message)
                toast.error(err.response.data.message)
            }




            console.log(check)


        }
        else {
            // alert("Something wrong with  your emailText")
            toast.error("Something wrong with your email")
        }
    }





    return (

        // <h1>
        //     Register Screen
        // </h1>



        <div className='mainRegister'>

            <div className='RegisterNav'>
                <h1 onClick={() => navigate("/")}>DashBoard</h1>
                <div>
                    {/* <>
                        <button id="check1234" onClick={() => { navigate("/Register") }}>SignUp</button>
                        <button id="check1234" onClick={() => { navigate("/Login") }}>Login</button>
                    </> */}
                   
                </div>
            </div>

            <MDBContainer fluid >

                <MDBRow className='d-flex justify-content-center align-items-center h-100 frontForm' >
                    <MDBCol col='12' className=''>

                        <MDBCard className='bg-white my-5 mx-auto registerForm' style={{ borderRadius: '1rem', maxWidth: '500px' }}>
                            <MDBCardBody className='p-5 w-100 d-flex flex-column'>

                                <h2 className="fw-bold mb-2 text-center">Sign Up</h2>
                                <p className="text-white-50 mb-3" id='font-color-register'>Please enter your Info </p>

                                <MDBInput wrapperClass='mb-4 w-100' label='UserName' id='formControlLg' type='text' size="lg" ref={userRef} />
                                <MDBInput wrapperClass='mb-4 w-100' label='Number' id='formControlLg3' type='text' size="lg" ref={numRef} />
                                <MDBInput wrapperClass='mb-4 w-100' label='Email address' id='formControlLg2' type='email' size="lg" ref={emailRef} />
                                <MDBInput wrapperClass='mb-4 w-100' label='Password' id='formControlLg1' type='password' size="lg" ref={passRef} />

                                {/* <MDBCheckbox name='flexCheck' id='flexCheckDefault' className='mb-4' label='Remember password' /> */}

                                <MDBBtn size='lg' onClick={Register}>
                                    Register
                                </MDBBtn>

                                <hr className="my-4" />

                                <div>
                                    <p className="mb-0">Already have a account? <a onClick={() => navigate("/Login")} style={{ cursor: "pointer" }} className="text-white-50 fw-bold LoginSign">Login</a></p>

                                </div>



                            </MDBCardBody>
                        </MDBCard>

                    </MDBCol>
                </MDBRow>

            </MDBContainer>
        </div>

    )

}


export default Register