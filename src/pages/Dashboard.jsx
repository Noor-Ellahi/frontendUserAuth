// Dashboard screen

import { useNavigate } from "react-router-dom"
import "./Dashboard.css"
import { useEffect, useState } from "react"
import axios from "axios"
import { toast } from "react-toastify"


const Dashboard = () => {


    const navigate = useNavigate()
    // Usestates :
    let [userData, setUserData] = useState(null)


    const logOut = () =>{
        localStorage.setItem("UserId" , null)
        setUserData(null)
        toast("Logged Out successfully")
    }









    const idCheck = async (id) => {
        // let apiUrl = "https://af88998a-d8be-40ab-a55e-f6b79f86bbae.e1-eu-north-azure.choreoapps.dev/user/userId"
        let apiUrl =  'https://backend-user-auth.vercel.app/user/userId'

        try {
            const res = await axios({
                method: "POST",
                url: apiUrl,
                data: {
                    userId: id
                }
            })
            // console.log(res)
            setUserData(res.data.data)
        }
        catch (err) {
            console.log("Err :", err)
            // alert(error.response.data.message)
        }
    }

    // UseEffects :
    useEffect(() => {
        if (localStorage.getItem("UserId") != null) {
            let fetchId = localStorage.getItem("UserId")
            let decodeId = atob(fetchId)
            // console.log(fetchId)
            idCheck(decodeId)
        }

    }, [])


    return (

        <div className="mainContainer">
            <div className="Navbar1">
                <h1>DashBoard</h1>
                <div>
                    {
                        (!userData) ?
                            (
                                <>
                                    <button id="check1234" onClick={() => { navigate("/Register")}}>SignUp</button>
                                    <button id="check1234" onClick={() => { navigate("/Login") }}>Login</button>
                                </>
                            )
                            :
                            (
                                <button id="check1234" onClick={logOut}>LogOut</button>
                            )
                    }
                </div>
            </div>
            <div className="frontPage">
                <div>
                    {/* <h1>HI <span>User</span></h1> */}
                    {
                        (userData) ?
                            (<h1>Hi {userData.userName}</h1>)
                            :
                            (
                                <h1>Hi User</h1>
                            )
                    }
                    <p>
                        This is a fully functional user authentication using mern stack.
                    </p>
                </div>
            </div>

        </div>

    )

}


export default Dashboard