import React, { useEffect, useState } from 'react'
import { FaDatabase } from 'react-icons/fa'
import { FaChartSimple, FaGear } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import axiosInstance from "../../../api/axiosInstance";


function AdminSidebar() {
  const [username, setUsername] = useState("")
  const [ dp, setDp] = useState("")

  useEffect(()=>{
      if(sessionStorage.getItem("user")){
        const user=JSON.parse(sessionStorage.getItem("user"))
        setDp(user.profilePic)
        setUsername(user.username)
        
      }
    },[])

  return (
    <>

  <div className='bg-red-300 md:min-h-screen h-fit py-10'>
    {/* image */}
      <div className='flex justify-center'>
        <img className='rounded-full object-cover' style={{width:'200px',height:'200px',bordrRadius:'50%'}} src={dp==""?'https://www.pngall.com/wp-content/uploads/15/User-PNG-Images-HD.png':dp.startsWith("https://lh3.googleusercontent.com/")?dp:`${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt='user'/>
      </div>
      {/* name */}
      <h3 className='text-xl font-bold my-5 text-center'>username</h3>
      {/* links */}
      <div className='mt-10 flex flex-col justify-center items-center'>
        <div className='mt-3'>
          <Link to={'/admin/dashboard'} className='flex items-center'><FaChartSimple className='me-2 text-blue-500'/>Dashboard</Link>
        </div>
        <div className='mt-3'>
          <Link to={'/admin/resources'} className='flex items-center'><FaDatabase className='me-2 text-yellow-400'/>Collections</Link>
        </div>
        <div className='mt-3'>
          <Link to={'/admin/settings'} className='flex items-center'><FaGear className='me-2'/>Settings</Link>
        </div>
      </div>
  </div>
      
    </>
  )
}

export default AdminSidebar