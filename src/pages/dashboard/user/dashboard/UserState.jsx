import React from 'react'

const UserState = ({stats}) => {
  return (
    <div className='my-5 space-y-4'>
        <div className='flex space-x-3'>
            <div className='bg-white shadow-md rounded-lg p-6 border border-gray-200
            hover:border-primary cursor-pointer hover:scale-105 transition-all duration '>
                <h2 className='text-xl font-semibold mb-2'>Total Payments</h2>
                <p className='text-2xl font-bold'>$ {stats?.totalPayments}/=</p>
            </div>
            <div className='bg-white shadow-md rounded-lg p-6 border border-gray-200
            hover:border-primary cursor-pointer hover:scale-105 transition-all duration '>
                <h2 className='text-xl font-semibold mb-2'>Total Products</h2>
                <p className='text-2xl font-bold'>{stats?.totalpurchasedProducts}</p>
            </div>
             <div className='bg-white shadow-md rounded-lg p-6 border border-gray-200
            hover:border-primary cursor-pointer hover:scale-105 transition-all duration '>
                <h2 className='text-xl font-semibold mb-2'>Total Reviews</h2>
                <p className='text-2xl font-bold'>{stats?.totalReviews}</p>
            </div>
        </div>
    </div>
  )
}

export default UserState