import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
import logo from '../assests/image/logo.png'
import { useAuth } from '../context/AuthContext'


const Navbar = () => {
    const {user} = useAuth();
    const navigate = useNavigate()
  return <>
  <header className=''>

    <div className=" container flex mx-auto justify-between items-center px-16 py-4  ">

        <div className='flex gap-1 items-center cursor-pointer'>
            <Link to={user ? "/profile" : "/login"}>
                <figure className='w-10 '>
                <img src={logo} alt=""  className='rounded-xl ' />
                
                </figure>
            </Link>
            <h1 className='text-gray-100'>Skill Swop</h1>
        </div>
        <div className='invisible'>
            <ul className='text-gray-400 flex gap-3 text-[13px]'>
                <li><Link><h1>Explore</h1></Link></li>
                <li><Link><h2>How It Works</h2></Link></li>
                <li><Link><h2>My Swaps</h2></Link></li>
            
            </ul>
        </div>
        <div>
            <ul className='flex gap-3 items-center '>
                <li><Link><button className='text-gray-400 cursor-pointer' onClick={() => navigate("/login")}>Login</button></Link></li>
                <li><Link><button className='text-gray-100 cursor-pointer border-0 bg-blue-700 px-3 py-1 rounded-lg transition-all duration-300 hover:bg-indigo-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/30 active:scale-95' onClick={()=> navigate("/register")}>Sign Up</button></Link></li>
            </ul>
        </div>


    </div>

  </header>
  
  </>
}

export default Navbar