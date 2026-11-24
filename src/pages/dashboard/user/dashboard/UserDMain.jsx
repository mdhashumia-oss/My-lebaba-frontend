import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { useGetUserStatsQuery } from '../../../../redux/features/stats/statsApi';
import Loading from '../../../../componennts/Loading';
import UserState from './UserState';
import { Bar } from "react-chartjs-2"

import { Chart as ChartJS, CategoryScale, LinearScale, BarController, Title, Tooltip, Legend, BarElement, plugins } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)


const UserDMain = () => {
  const { user } = useSelector(state => state.auth);

  const { data: userData, isLoading, error } = useGetUserStatsQuery(user?.email);

  if (isLoading) return <Loading />
  if (error) return <div>Failed to fetch data</div>

  const stats = userData?.data || {};

  const { totalPayments, totalReviews, totalpurchasedProducts } = stats;

  const data = {
     
    datasets: [
      {
        label: 'User Stats',
        data: [totalPayments, totalpurchasedProducts * 100, totalReviews * 100],
        backgroundColor:[ 
                           'rgba(255, 99, 132, 0.8)',
                            'rgba(255, 159, 64, 0.8)',
                            'rgba(255, 205, 86, 0.8)'
                            ],
         BorderColor:[         
                           'rgba(255, 99, 132, 1)',
                            'rgba(255, 159, 64, 1)',
                            'rgba(255, 205, 86, 1)'
                            ],
         borderWidth: 1
  }
          ]
        }
const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top'
    },
    tooltip: {
      callbacks: {
        label: function (tooltipItem) {
          if (tooltipItem.label === 'Total Payments') {
            return `Total Payments: $${tooltipItem.raw.toFixed(2)}`;
          }
          return `${tooltipItem.label}: {tooltipItem.raw}`;
        },
      },
    }
  }
}

return (
  <div className='p-6'>
    <div>
      <h1 className='text-2xl font-semibold mb-4'>User Dashboard</h1>
      <p className='text-gray-500'>Hi, {user?.username}! Welcome to your user dashboard.</p>
    </div>

    <UserState stats={stats} />

    <div className='mb-6'>
      <Bar data={data} options={options} />
    </div>
  </div>

)
}

export default UserDMain