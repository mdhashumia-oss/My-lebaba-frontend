

import { Outlet } from 'react-router-dom'
import './App.css'
import Navbar from './componennts/Navbar'
import Footer from './componennts/Footer'

function App() {


  return (
    <>
    <Navbar/>
    <main className='min-h-screen'>
         <Outlet/>
    </main>
     <Footer/>
    </>
  )
}

export default App 
