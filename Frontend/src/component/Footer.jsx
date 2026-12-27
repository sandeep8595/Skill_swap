import React from 'react'
import logo from '../assests/image/logo.png'
import GitHub from '../assests/image/github.png'
import LinkedIn from '../assests/image/linkedin.png'
import Twiter from '../assests/image/twiter.png'
import { Link } from 'react-router-dom'
import { CircleLetterC } from 'lucide-react'

const Footer = () => {
    return <>

        <footer className='max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8'>
            {/* main container */}
            <div className=' border-t border-b border-slate-800  p-4 '>
                {/* footer List */}
                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4  '>
                    {/* skill swap Info */}
                    <div className='flex flex-col gap-2'>
                        <div className='flex justity-center items-center'>
                            <img src={logo} alt="" className='w-8' />
                            <h1 className='text-gray-200'>Skill Swop</h1>
                        </div>
                        <div>
                            <p className='text-gray-400 text-sm'>Teach what you know, learn what you love</p>
                        </div>
                        <div>
                            <ul className='flex gap-2'>
                                <li ><Link><img src={GitHub} alt="" width={25} className='bg-gray-600 rounded-2xl'  /></Link></li>
                                <li><Link><img src={LinkedIn} alt="" width={25} className='bg-gray-600 rounded-2xl' /></Link></li>
                                <li><Link><img src={Twiter} alt="" width={25} className='bg-gray-600 rounded-xl'  /></Link></li>
                            </ul>
                        </div>
                    </div>
                    {/* Plateform List */}
                    <div>
                        <ul className='flex flex-col gap-1'>
                            <li className='text-gray-200'>Plateform</li>
                            <li className='text-gray-400 text-sm'><Link>Explore Skills</Link></li>
                            <li className='text-gray-400 text-sm'><Link>How it Works</Link></li>
                            <li className='text-gray-400 text-sm'><Link >My Swaps</Link></li>

                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <ul className='flex flex-col gap-1'>
                            <li className='text-gray-200'>Resources</li>
                            <li className='text-gray-400 text-sm'><Link >Beginner Guide</Link></li>
                            <li className='text-gray-400 text-sm'><Link>Zoom Setup</Link></li>
                            <li className='text-gray-400 text-sm'><Link>Help Center</Link></li>

                        </ul>
                    </div>

                    {/* Start */}

                    <div>
                        <ul className='flex flex-col gap-1'>
                            <li className='text-gray-200'>Get Started</li>
                            <li className='text-gray-400 text-sm'><Link>Login</Link></li>
                            <li className='text-gray-400 text-sm'><Link>Sign Up</Link></li>
                            <li className='text-gray-400 text-sm'><Link>Profile</Link></li>

                        </ul>
                    </div>


                </div>


            </div>

            {/* term and condition */}
            <div className='flex justify-center items-center sm:justify-between mt-4 p-4 text-gray-400 flex-col md:flex-row gap-2'>
                <div className='flex items-center gap-1'>
                    <p> <span>< CircleLetterC className=' w-5 h-5'/></span></p>
                    <p className='text-sm'>2026 Skill Swap. All rights reserved.</p>
                    
                </div>
                <div className='text-sm'><p >Privacy Policy . Terms of Servise</p></div>
            </div>

        </footer>


    </>

}

export default Footer