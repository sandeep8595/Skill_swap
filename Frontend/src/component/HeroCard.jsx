import React from 'react'
import image1 from '../assests/image/img1.png'
import image2 from '../assests/image/img2.png'
import { ArrowLeftRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'



const HeroCard = () => {
    const {user} = useAuth()
    const navigate = useNavigate()

    const handleRegister = (e) => {
        e.preventDefault()
        if(!user) {
            navigate('/register')
        }else{
            navigate('/explore')
        }
    }


    const handleSubmit = (e) => {
        e.preventDefault();
        navigate('/explore')
    }

    return <>

        <div className="hero-section px-4 sm:px-6 lg:px-8 py- max-w-5xl w-full mx-auto flex  justify-between flex-col lg:flex-row sm:py-4 md:py-6 lg:py-10  md:flex-row gap-10 lg:gap-12   ">


            <div className=" flex flex-col justify-center items-center gap-3 md:justity-start md:items-start  ">
                <div>
                    <h1 className='text-gray-100 font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight  text-center md:text-start'>Teach What You Know Learn <span className='bg-linear-to-t from-blue-400 to-purple-400 bg-clip-text text-transparent'>What You Love</span></h1>
                </div>
                <div>
                    <p className='text-gray-400 pb-4 max-w-lg mx-auto lg:mx-0 text-center md:text-start '>The peer-to-peer skill exchange platform. Trade your expertise for someone else's, collaborate, and grow together without spending a dime.</p>
                </div>
                <div className="flex gap-3 justify-center lg:justify-start">
                    <button
                    onClick={handleRegister}
                     className='hover:cursor-pointer text-gray-100 border-0 bg-sky-700 p-2 rounded-xl transition-all duration-300 hover:bg-indigo-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/30 active:scale-95'>Start Swapping Free</button>
                    <button
                    onClick={handleSubmit}
                     className='hover:cursor-pointer text-gray-200 border-gray-400 border p-2 rounded-xl transition-all duration-300 hover:bg-slate-800 hover:border-slate-400 hover:-translate-y-0.5'>Explore Skills</button>
                </div>

            </div>


            <div className=''>
                <div className="hero-card group flex flex-col justify-center items-center gap-5 relative gradient bg-linear-to-l from-gray-900 to-slate-900/70 backdrop-blur-md p-8 rounded-2xl border border-slate-700/80 transition-all duration-300 hover:border-indigo-500/60 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/20 ">
                    <div className="text-xs text-gray-200 outline outline-gray-600 rounded-2xl  px-3 py-1 absolute top-[-10px] bg-[#121C2F]">
                        <p>Live Swap Match</p>

                    </div>

                    <div className='flex justify-between items-center gap-6 p-1'>
                        <div className='w-14 flex flex-col justify-center items-center gap-1 '>
                            <img src={image1} alt=""  className='rounded-full ring-2 ring-indigo-500/40 transition duration-300 group-hover:ring-indigo-400' />
                            <h1 className='text-gray-200'>Peter</h1>
                            <p className='text-gray-400 text-sm border-0  bg-gray-700 rounded-lg px-2.5 py-0.5 whitespace-nowrap '>Reat & Node</p>

                        </div>

                        <div className='text-sky-500 transition-transform duration-300 group-hover:scale-110'><ArrowLeftRight /></div>
                        <div className='w-14 h-14 flex flex-col justify-center items-center gap-1'>
                            <img src={image2} alt=""  className='rounded-full ring-2 ring-indigo-500/40 transition duration-300 group-hover:ring-indigo-400' />
                            <h1 className='text-gray-200'>Sarah</h1>
                            <p className=' text-gray-400 text-sm border-0 bg-gray-700 rounded-lg px-2.5 py-0.5 whitespace-nowrap'>UI/UX Design</p>
                        </div>

                    </div>

                    <div className=''>
                        <p className='text-xs text-gray-200 outline outline-gray-600 rounded-2xl  px-3 py-1 mt-2 transition-all duration-300 border border-slate-600  '> Join Meet Sesson</p>

                    </div>

                </div>
            </div>
        </div>






    </>
}

export default HeroCard