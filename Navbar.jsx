import React, { useRef, useState, useEffect}from 'react'
import '../App.css'
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross1 } from "react-icons/rx";
import NavTop from './NavTop';
import {motion} from 'framer-motion'

function Navbar() {
    const[scroll, setScroll] = useState(false)
    

   

   const btnref = useRef(null)

 
   const handleshow = ()=>{
setShow(!show)
   }

  return (
    <header >
       <NavTop/>
   {/* header main contain */}

    <motion.div
    initial={{opacity: 0, scale:1}}
      transition={{duration: 0.8}}
      whileInView={{opacity: 1, scale:1, y:-20}}
      drag
     className='maincontent container'>
    <h1 className='text-white text-4xl font-bold mb-5 w-full'>Delivering Superior Services</h1>
    <h1 className='headertext text-4xl font-bold' >IT Solutions</h1>
    <p className='maintext '>You can easily change any desing to your own. it is also highly <br></br> customizable SEO friendlytemplate </p>
    <div className='w-full'>
        <button className='mainbtn1 '>Get Quotes</button>
        <button className='mainbtn1 '>Get Started</button>
    </div>
   </motion.div>
    </header>
  )
}

export default Navbar
