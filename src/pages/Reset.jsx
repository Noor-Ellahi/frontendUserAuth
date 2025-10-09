
import { useNavigate } from "react-router-dom"
import "./Reset.css"
import axios from 'axios';
import { toast } from 'react-toastify';
import { useRef, useState } from "react";

const Reset = () => {

    // Usestate :
    let [count, setCount] = useState(1)
    const [fade, setFade] = useState(false);
    // Ref :
    const emailRef = useRef()
    const inputRef = useRef([])

    // Ref;
    const rePassRef = useRef()
    const againPassRef = useRef()

    const navigate = useNavigate()



    // For user verifying

    const sendCode = async () => {

        // let apiUrl = "https://af88998a-d8be-40ab-a55e-f6b79f86bbae.e1-eu-north-azure.choreoapps.dev/user/verify"
        let apiUrl =  'https://backend-user-auth.vercel.app/user/verify'
        try {
            const res = await axios({
                method: "POST",
                url: apiUrl,
                data: {
                    userEmail: emailRef.current.value
                }
            })
            console.log(res)
            toast("Verification code send to your gmail")



            setFade(true); // reset fade for fade-in

            setTimeout(() => {
                setFade(false); // reset fade for fade-in
                setCount(2)
            }, 300);
        }
        catch (err) {
            console.log("Something went wrong while checking ur Email ", err)
            toast.error(err.response.data.message)
        }
    }


    // for code verifying
    const verifyCode = async () => {
        console.log("H1")
        let arr = []
        // console.log(inputRef.current.length)
        for (let item of inputRef.current) {
            // console.log(item.value)
            arr.push(item.value)
        }
        let inputCode = arr.join('')
        // console.log(arr.join(""))

        // let apiUrl = "https://af88998a-d8be-40ab-a55e-f6b79f86bbae.e1-eu-north-azure.choreoapps.dev/user/verify/code"
        let apiUrl =  'https://backend-user-auth.vercel.app/user/verify/code'
        try {
            const res = await axios({
                method: "POST",
                url: apiUrl,
                data: {
                    code: inputCode
                }
            })
            console.log(res)
            toast("Code has been verified.")



            setFade(true); // reset fade for fade-in

            setTimeout(() => {
                setFade(false); // reset fade for fade-in
                setCount(3)
            }, 300);
        }
        catch (err) {
            console.log("Something went wrong while sending code ", err)
            toast.error(err.response.data.message)
        }



    }


    // Some functionality for input verificaiton code
    const handleInput = (e, index) => {
        // console.log(index , e.target)
        if (e.target.value.length > 0 && index < inputRef.current.length - 1) {
            inputRef.current[index + 1].focus()
        }
    }

    const handleKeyTap = (e, index) => {
        if (e.key === "Backspace" && e.target.value === '' && index > 0) {
            inputRef.current[index - 1].focus()
            // console.log(inputRef.current[index])
        }
    }


    // For changing password 
    const changePassword = async () => {
        // console.log("WISDA")
        let apiUrl = "https://af88998a-d8be-40ab-a55e-f6b79f86bbae.e1-eu-north-azure.choreoapps.dev/user/update/password"
        try {
            if (againPassRef.current.value == rePassRef.current.value) {
                const res = await axios({
                    method: "PUT",
                    url: apiUrl,
                    data: {
                        newPassword: rePassRef.current.value
                    }
                })
                console.log(res)
                toast("Password has been changed")
                navigate("/")
            }
            else{
                toast.error("One of the Pass is Diff")
            }



        }
        catch (err) {
            console.log("Something went wrong while updating ur password ", err)
            toast.error(err.response.data.message)
        }
    }




    return (

        <div className="mainReset">
            <div className={`innerReset ${fade ? "fade-out" : "fade-in"}`}>


                {
                    count && count === 1 &&
                    (

                        <div className="childReset">
                            <h1>Forget Password?</h1>
                            <p>Please enter your email address so we can confirm it's you and send you an email.</p>
                            <input
                                type="email"
                                placeholder="Email address..."
                                ref={emailRef}
                            />
                            <div>
                                <div>
                                    <button onClick={() => navigate("/Login")}>Cancel</button>
                                    <button className="specialReset" onClick={sendCode}>Send</button>
                                </div>
                            </div>
                        </div>

                    )
                }

                {
                    count && count === 2 &&
                    (
                        <div className="childReset emailVerifyDiv">

                            <h1>Email Verification</h1>
                            <p>Enter the 6-digit code sent to your email</p>

                            <div>
                                {Array(6).fill(0).map((_, index) => (
                                    <input
                                        type="text"
                                        maxLength={1}
                                        key={index}
                                        required
                                        ref={(e) => { inputRef.current[index] = e }}
                                        onInput={(e) => handleInput(e, index)}
                                        onKeyDown={(e) => handleKeyTap(e, index)}
                                    />
                                ))}
                            </div>

                            <button onClick={verifyCode}>Verify</button>
                        </div>
                    )
                }

                {
                    count && count === 3 &&
                    (


                        <div className="childReset">
                            <p className="resetPasswordPara">Enter your new password</p>
                            <input
                                type="password"
                                placeholder="New password ..."
                                ref={rePassRef}
                            />
                            <p className="resetPasswordPara">Confirm password</p>
                            <input
                                type="password"
                                placeholder="Re-enter...."
                                ref={againPassRef}
                            />
                            <div>
                                <div>
                                    {/* <button >Change</button> */}
                                    <button className="specialReset" onClick={changePassword}>Change</button>
                                </div>
                            </div>
                        </div>


                    )
                }



            </div>
        </div>
    )
}


export default Reset