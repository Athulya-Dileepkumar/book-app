import React, { useEffect, useState } from 'react'
import AdminHeader from '../Components/AdminHeader'
import Adminsidebar from '../Components/AdminSidebar'
import { ToastContainer } from 'react-toastify'
import { FaPen } from 'react-icons/fa6'
import { useNavigate } from 'react-router-dom'
import { adminUpdateAPI } from '../../services/allApi'
import axiosInstance from "../../../api/axiosInstance";




function AdminSettings() {


  const [userDetails, setUserDetails] = useState({
    username: "", password: "", cPassword: "", profilePic: "", bio: "", role: "", id: ""
  })

  const [existingPicture, setExistingPicture] = useState("")
  const [preview, setPreview] = useState("")
  const [imgType, setImgType] = useState(false)
  const [passwordMatch, setPasswordMatch] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))
      setUserDetails({ ...userDetails, username: user.username, bio: user.bio, role: user.role, id: user._id })
      setExistingPicture(user.profilePic)
    }
  }, [])


  const handleFileUpload = (e) => {
    console.log(e.target.files[0]);
    const imgFile = e.target.files[0]
    if (imgFile.type.startsWith('image/')) {
      setUserDetails({ ...userDetails, profilePic: e.target.files[0] })
      const url = URL.createObjectURL(e.target.files[0])
      setPreview(url)
      setImgType(true)
    } else {
      setImgType(false)
    }

  }

  const checkPassword = (data) => {
    setUserDetails({ ...userDetails, cPassword: data })
    userDetails.password == data ? setPasswordMatch(true) : setPasswordMatch(false)
  }


  //reset

  const handleResetFrom = () => {
    const user = JSON.parse(sessionStorage.getItem("user"))
    setUserDetails({ ...userDetails, username: user.username, bio: user.bio, role: user.role, id: user._id, password: "", cPassword: "", profilePic: "" })
    setExistingPicture(user.profilePic)
    setPreview("")
    setImgType(false)
    setPasswordMatch(true)
  }


  //updateProfile

  const handleUpdateProfile = async () => {
    const { username, password, cPassword, profilePic, bio, role, id } = userDetails
    if (!username || !password || !cPassword || !bio) {
      toast.info("please fill missing fields")
    } else if (passwordMatch) {
      const reqBody = new FormData()
      for (let key in userDetails) {
        if (key != "profilePic") {
          reqBody.append(key, userDetails[key])

        } else {
          preview ? reqBody.append("profilePic", profilePic) : reqBody.append("profilePic", existingPicture)
        }
      }

      //api call
      const result = await adminUpdateAPI(id, reqBody)
      console.log(result);
      if (result.status == 200) {
        toast.success("user profile updated")
        setTimeout(() => {
          sessionStorage.clear()
          navigate('/login')
        }, 2500)
      }

    }
  }



  return (
    <div>
      <AdminHeader />
      <div className='md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <Adminsidebar />
        </div>
        <div className='col-span-4 p-10'>
          <h1 className='text-3xl font-bold text-center mb-10'>Settings</h1>
          <div className='md:grid grid-cols-2 items-center'>
            {/* text part */}
            <div>
              <h2 className='text-xl mb-5 font-bold'>Welcome, Admin 👋</h2>
              <p className='text-justify'>This is your personal administration space where you can manage your account details,
                system preferences, and platform roles with ease. From here, you can update essential information such as your
                username, password, contact details, and notification preferences — ensuring your access remains secure and personalized.</p>
              <h4 className='text-lg my-5 font-medium'>🔧 What You Can Manage in This Section:</h4>
              <ul>
                <li>✏️ Update personal details (name, email, role, profile picture)</li>
                <li>🔐 Change or reset your password</li>
                <li>📢 Configure notification and alert preferences</li>
                <li>👥 Manage permissions based on assigned access level</li>
                <li>🧩 Customize dashboard visibility and layout</li>
              </ul>
              <p className='my-5 text-justify'>Your profile settings help ensure your administrative tools work the way you need them
                to — securely, efficiently, and with complete control. Thank you for keeping the platform organized and running smoothly.
                Continue managing, updating, and improving the system — one step at a time. 🚀📚</p>
            </div>

            {/* edit form */}

            <div className='flex justify-center items-center flex-col my-5'>
              {/* edit picture */}
              <label htmlFor="userProfile">
                <input type="file" id='userProfile' hidden onChange={e => handleFileUpload(e)} />
                {

                  existingPicture == "" ?
                    <img src={preview ? preview : "https://www.pngall.com/wp-content/uploads/15/User-PNG-Images-HD.png"} alt="user" style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 rounded z-52' />
                    :

                    existingPicture.startsWith("https://lh3.googleusercontent.com/") ?
                      <img src={preview ? preview : existingPicture} alt="user" style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 z-52' />

                      :
                      <img src={preview ? preview : `${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`} alt="user" style={{ width: '100px', height: '100px', borderRadius: '50%' }} className='border border-gray-300 z-52' />

                }

                <button className='bg-black text-white px-3 py-2 rounded z-53 absolute' style={{ marginLeft: '50px', marginTop: '-15px' }}><FaPen /></button>
              </label>

              {!imgType && <div className='mt-5 text-yellow-500 text-sm'>*Only accept image file</div>}
              {/* username */}
              <div className='mt-10 mb-3 w-full px-5'>
                <input type="text" placeholder='Username' onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} value={userDetails.username} className='w-full border border-gray-300 rounded p-2' />
              </div>
              {/* new password */}
              <div className='mb-3 w-full px-5'>
                <input type="password" value={userDetails.password}
                  onChange={e => setUserDetails({ ...userDetails, password: e.target.value })} placeholder='New Password' className='w-full border border-gray-300 rounded p-2' />
              </div>
              {/* confirm password */}
              <div className='mb-3 w-full px-5'>
                <input type="password" value={userDetails.cPassword}
                  onChange={(e) => checkPassword(e.target.value)} placeholder='Confirm Password' className='w-full border border-gray-300 rounded p-2' />
              </div>
              {!passwordMatch && <div className='mb-3 text-yellow-500 text-sm'>*Password and confirm password must be same</div>}
              {/* bio */}
              <div className='mb-3 w-full px-5'>
                <input type="text" value={userDetails.bio} onChange={(e) => setUserDetails({ ...userDetails, bio: e.target.value })} placeholder='Bio' className='w-full border border-gray-300 rounded p-2' />
              </div>
              {/* reset & update button */}
              <div className='flex justify-end w-full px-5 mt-5'>
                <button className='bg-yellow-600 text-white py-2 px-3 rounded' onClick={handleResetFrom}>RESET</button>
                <button className='bg-green-600 text-white py-2 px-3 rounded ms-5' onClick={handleUpdateProfile}>UPDATE</button>
              </div>
            </div>


          </div>
        </div>
      </div>
      {/* toaster */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </div>
  )
}

export default AdminSettings
