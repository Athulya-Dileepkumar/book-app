import React, { useContext } from 'react'
import { FaPowerOff } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'
import { routeGuardContext } from '../../contextAPI/RouteGuard'


function AdminHeader() {

  const navigate = useNavigate()
  const {role,setRole,authorisedUser, setAuthorisedUser} = useContext(routeGuardContext)

  const logOut = () =>{
    sessionStorage.clear()
    setAuthorisedUser(false)
    navigate('/')
  }

  return (
    <>
       {/* header top */}
      <div className='felx justify-between items-center p-3 md:px-20'>
        {/* logo */}
        <div className='flex items-center'>
          <img src="https://media1.tenor.com/m/3n-ASJF-Y9YAAAAC/reading-read.gif" alt="logo" width={'70px'} height={'10px'} />
          <h1 className='text-2xl font-bold ms-2 md:hidden'>BOOKSTORE</h1>
        </div>

        {/* logout */}
        <button onClick={logOut} className='ml-auto flex items-center px-3 py-2 bg-black text-white rounded border border-black hover:bg-white hover:text-black'>
          Logout <FaPowerOff className="ms-2" />
        </button>
      </div>

      {/* header marquee */}
      <div className='w-full p-3 bg-black text-white'>
        <marquee>Welcome Admin, You'r all set to manage and monitor the system. Let's get into the work?!!!</marquee>
      </div>
    </>
  )
}

export default AdminHeader