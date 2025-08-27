import { Link } from "react-router-dom"

// import "../components/navbar.css"


const Navbar = () => {

    return (
        <nav className="Navbar">


            <h1>Dashboard</h1>
            {/* <h1 className="logo">Dashboard</h1> */}
            <ul>
                <li>
                    <Link to="/">Dashboard</Link>
                </li>
                <li>
                    <Link to="/Register">Register</Link>
                </li>
                <li>
                    <Link to="/Login">Login</Link>
                </li>
                <li>
                    <Link to="/Reset">Reset</Link>
                </li>
                
            </ul>
        </nav>
    )
}

export default Navbar