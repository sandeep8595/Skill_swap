import React from 'react'

import cardData from '../assests/data/howItsWorks.js'

const WorkList = () => {
    return <>

        <div className="card max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-10 mt-8 pb-6">

            <div className='py-4 lg:pb-8'>
                <h1 className='text-center text-[#333A7D] font-bold'>How it Works</h1>
            <p className='text-center text-gray-200 pb-4'>Swap skills in three simple steps </p>
            </div>

            <div className="grid grid-cols-1  md:grid-cols-3 sm:grid-cols-2  gap-6">

                {
                    cardData.map((item) => (
                        <div key={item.id} className="card h-full border border-slate-700/80 bg-slate-900/50 transition-all duration-300 hover:border-indigo-500/50 hover:-translate-y-1 p-8 rounded-xl">
                            <div className='py-2 px-1 flex items-center gap-2'>
                                <div className={``}>
                                    <item.icon className={` rounded-md gradient bg-linear-to-l ${item.iconBg}  w-10 h-10 p-1 shrink-0  `}/>
                                </div>
                                <div>
                                    <h1 className='text-indigo-500'>{item.title}</h1>
                                </div>
                            </div>
                            <div>
                                <p className='text-gray-400'>{item.discription}</p>
                            </div>

                        </div>
                    ))
                }

            </div>

        </div>



    </>
}

export default WorkList