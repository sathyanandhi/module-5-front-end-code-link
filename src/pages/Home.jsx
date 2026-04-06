import React, { useEffect } from 'react'
import Navbarpage from '../components/Navbar'
const Home = () => {
    useEffect(()=>{
          localStorage.removeItem("token")
        })
  return (
    <div>
      {/* <h1>hi</h1> */}
       <Navbarpage/>

    </div>
  )
}

export default Home
