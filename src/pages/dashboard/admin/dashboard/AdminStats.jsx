import React from 'react'

const AdminStats = ({stats }) => {
  return (
     <div className='my-5 space-y-4'>
        <div className='flex space-x-3'>
       <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
             <div className='bg-white shadow-md rounded-lg p-6 border border-gray-200
            hover:border-primary cursor-pointer hover:scale-105 transition-all duration '>
                <h2 className='text-xl font-semibold mb-2'>Total Earning</h2>
                <p className='text-2xl font-bold'>${stats?.totalEarnings}</p>
            </div>
            <div className='bg-white shadow-md rounded-lg p-6 border border-gray-200
            hover:border-primary cursor-pointer hover:scale-105 transition-all duration '>
                <h2 className='text-xl font-semibold mb-2'>All Orders</h2>
                <p className='text-2xl font-bold'>{stats?.totalOrders}</p>
            </div>
             <div className='bg-white shadow-md rounded-lg p-6 border border-gray-200
            hover:border-primary cursor-pointer hover:scale-105 transition-all duration '>
                <h2 className='text-xl font-semibold mb-2'>All users</h2>
                <p className='text-2xl font-bold'>{stats?.totalUsers}</p>
            </div>
               <div className='bg-white shadow-md rounded-lg p-6 border border-gray-200
            hover:border-primary cursor-pointer hover:scale-105 transition-all duration '>
                <h2 className='text-xl font-semibold mb-2'>Total Products</h2>
                <p className='text-2xl font-bold'>{stats?.totalProducts}</p>
            </div>
       </div>
        </div>
    </div>
  )
}

export default AdminStats