import React, { useEffect, useState } from 'react'
import avatarImg from "../../../../assets/avatar.png"
import { useDispatch, useSelector } from 'react-redux'
import { useEditProfileMutation } from '../../../../redux/features/auth/authApi'
import { useNavigate } from 'react-router-dom'
import { setUser } from '../../../../redux/features/auth/authSlice'



const UserProfile = () => {

    const {user} = useSelector(state=> state.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [formData, setFormData ] = useState({
        username:'',
        profileImage:'',
        bio:'',
        profession:'',
        userId:''
    })

    //Load user data
    useEffect(()=>{
        if(user){
            setFormData({
                username: user.username || '',
                profileImage:user?.profileImage || '',
                bio:user?.bio || '',
                profession: user?.profession || '',
                userId: user?._id ||''
            })
        }
    }, [user])

    const handleChange = (e) =>{
      
        
        setFormData({
            ...formData,
            [e.target.name] : e.target.value
            //username: formData.username
        })
    }

    const [editProfile, {isLoading, isError, error}] =   useEditProfileMutation()

    const handleSubmit = async(e)=>{
         e.preventDefault()
          
         const updatedUser = {
            username: formData.username,
            profileImage: formData.profileImage,
            bio: formData.bio,
            profession:formData.profession,
            userId: formData.userId 
         }
try {
    const response = await editProfile({id: user?._id, profileData: updatedUser}).unwrap();
   
    // console.log("Updated User:", response)
     dispatch(setUser(response.data))
    alert("Profile update successfully!")

    setIsModalOpen(false)
     navigate("/login")
} catch (error) {
        console.log("Update Error:", error);
        alert(error?.data?.message || "Profile update failed!");
}
    }
    return (
        <div className='container mx-auto p-6'>
            <div className='flex items-center mb-4'>
                <div className='w-32 h-32 rounded-full overflow-hidden ring ring-blue-400'>
                    <img src={formData.profileImage || avatarImg} alt='Profile' className='w-full h-full object-cover rounded-full ring' />
                </div>
                <div className='ml-6 space-y-1'>
                    <h2 className='text-2xl font-semibold'>Username: {formData.username || "N/A"}</h2>
                    <p className='text-gray-700'>User Bio: {formData.bio || "N/A"}</p>
                    <p className='text-gray-700'>Profession: {formData.profession || "N/A"}</p>
                </div>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="ml-auto hover:text-blue-700">
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                    </svg>
                </button>
            </div>

            {
                isModalOpen && (
                    <div className='fixed inset-0 bg-black/75 flex items-center justify-center z-50'>
                        <div className='bg-white p-6 rounded-lg md:w-96 max-w-xl mx-auto relative'>
                            <button 
                            className='absolute top-2 right-2 text-gray-500 hover:text-gray-800'
                            onClick={() => setIsModalOpen(false)}>
                                <svg
                                    className="w-6 h-6"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                                    />
                                </svg>
                            </button>
                            <h2 className='text-2xl font-semibold mb-4 '>Edit Profile</h2>

                            {/*form to callect data */}
                             <form onSubmit= {handleSubmit}>
                                <div className='mb-4'>
                                    <label htmlFor="username"
                                    className='block text-sm font-medium text-gray-700'
                                    >Username</label>
                                    <input type="text" name="username" id="username"
                                     value={formData.username} 
                                     onChange={handleChange}
                                    className='mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm'
                                    required
                                    />
                                </div>
                                <div className='mb-4 '>
                                    <label htmlFor="profileImage"
                                    className='block text-sm font-medium text-gray-700'
                                    >Profile Image URL</label>
                                    <input type="text" name="profileImage" id="profileImage"
                                     value={formData.profileImage }
                                     onChange={handleChange}
                                    className='mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm'
                                    required
                                    />
                                </div>
                                 <div className='mb-4 '>
                                    <label htmlFor="bio"
                                    className='block text-sm font-medium text-gray-700'
                                    >Write Bio </label>
                                    <textarea type="text" name="bio" id="bio"
                                     value={formData.bio}
                                     onChange={handleChange}
                                     rows="3"
                                    className='mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm'
                                    required
                                    />
                                </div>
                                  <div className='mb-4 '>
                                    <label htmlFor="profession"
                                    className='block text-sm font-medium text-gray-700'
                                    >Profession</label>
                                    <input type="text" name="profession" id="profession"
                                     value={formData.profession}
                                     onChange={handleChange} 
                                    className='mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm'
                                    required
                                    />
                                </div>
                                <button type='submit' className={`mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded-md`}>Update Profile</button>
                            </form>
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export default UserProfile