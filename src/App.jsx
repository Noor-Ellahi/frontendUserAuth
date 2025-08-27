import { useState } from 'react'
import 'mdb-react-ui-kit/dist/css/mdb.min.css';

import { Link, Route, Routes } from "react-router-dom"

// Pages
// import About from "./pages/about.jsx"
// import Portfolio from './pages/portfolio.jsx';
// import Contact from './pages/contact.jsx';

import Login from "./pages/Login.jsx";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard.jsx";
import Reset from './pages/Reset.jsx';

// Alert library :(
import { ToastContainer } from 'react-toastify';

// Components
import Navbar from './components/Navbar';

function App() {
  const [count, setCount] = useState(0)


  // const Home = () => {
  //   return (

  //     <>
  //       <h1>
  //         Home screen
  //       </h1>

  //       <button onClick={() => setCount((count) => count + 1)}>
  //         count is {count}
  //       </button>
  //     </>
  //   )
  // }

  return (
    <>

      <ToastContainer/>

      {/* <Navbar /> */}





      {/* <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav> */}

      {/* <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />}/>
        <Route path="/portfolio" element={<Portfolio />}/>
      </Routes> */}

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/reset" element={<Reset/>} />
      </Routes>



    </>
  )
}

export default App
