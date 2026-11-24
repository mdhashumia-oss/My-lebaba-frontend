import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { useRegisterUserMutation } from '../redux/features/auth/authApi'

const Register = () => {
    const [message, setMessage] = useState('')
    const { register, handleSubmit, formState: { errors }, } = useForm()

    const [registerUser, {isLoading}] = useRegisterUserMutation()
    const navigate = useNavigate()

    const onSubmit = async(data) => {
       
        try {
             await  registerUser(data).unwrap();
             alert("Registration successfull!")
              navigate('/login')
            
        } catch (error) {
            setMessage("Registration failed!")
        }
    }
    return ( 
        <section className='h-screen flex items-center justify-center'>
            <div className='shadow bg-white p-8 max-w-sm mx-auto'>
                <h2 className='text-2xl font-semibold pt-5'>Please Register!</h2>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className='space-y-5 pt-6 max-w-sm'>
                    <input
                        {...register("username", { required: true })}
                        type="text" placeholder="Username" required className='w-full bg-gray-100 focus:outline-none px-5 py-2' />
                    {errors.username && <span className='text-red-500 text-sm'>Username is required</span>}
                    <input
                        {...register("email", { required: true })}
                        type="email" placeholder="Email" required className='w-full bg-gray-100 focus:outline-none px-5 py-2' />
                    {errors.email && <span className='text-red-500 text-sm'>Email is required</span>}
                    <input
                        {...register("password", { required: true })}
                        type="password" placeholder="Password" required className='w-full bg-gray-100 focus:outline-none px-5 py-2' />

                    {errors.password && <p className='text-red-500 text-sm'>Password is required</p>}

                    {message && <p className='text-red-500 text-sm'>You give info is not valid </p>}


                    <button className='w-full mt-3 bg-primary hover:bg-primary/90 text-white font-mediem py-3 px-5 rounded-md'>Register</button>
                </form>
                <div
                    className='my-5 italic text-sm text-center'
                >Have an account? <Link to='/login' className='text-red-700 px-1 underline cursor-pointer'>Login</Link> here</div>
            </div>
        </section>
    )
}

export default Register