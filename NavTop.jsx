import { useRef, useState,useEffect } from 'react'
import React from 'react'
import '../App.css'
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross1 } from "react-icons/rx";
import { Routes , Route, Link } from 'react-router-dom';
import { } from 'react-bootstrap';
import Slidecard from './Slidecard';
import Formcomp from './Formcomp';
import Footer from './Footer';
import Card from './Card';
import Navbar from './Navbar'
import { useLocation } from "react-router-dom";

function NavTop() {
 const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

    const[show, setShow] = useState(false)

     const btnref = useRef(null)

      const handleshow = ()=>{
setShow(!show)
   }

     const handler = ()=>{ 
    btnref.current.classList.toggle("active")
   }

  return (
    <div className='topnav'>
       <div className='Navtop'>
 <nav className=' w-[100%] h-20 flex justify-between align-middle'>
        <div className='navfis-img w-[15%] h-20 flex flex-col justify-center align-middle'>
            <img className='w-[100%] h-10 ' src="/public/Verman orignal-01.png" alt="navimage" />
        </div>
        <div className={`${show ? 'menu-mobile':'menu-web'} w-[55%] h-20 flex flex-col justify-center align-middle`}>
            <ul className='navul flex gap-7 font-bold text-white text-lg '>
               <Link to="/"><li>Home</li></Link> 
             <Link to="/services"><li>Services</li></Link>   
              <Link to="/blog"><li>Blog</li></Link>  
               <Link to="/contact"><li>Contact Us</li></Link> 
              <Link to="/about"> <li>About Us</li></Link> 
            </ul>
        </div>
        <div className=' w-auto h-20 flex flex-col justify-center align-middle '>
 <button ref={btnref} onClick={handler} className='navbtn w-[40px] h-[40px]  rounded-full bg-white
        flex flex-col justify-center align-middle cursor-pointer '>
      <span className='icon'></span>
        </button>
        </div>
       <div className='hum-btn'>
        <button onClick={handleshow}>
           {show ? <RxCross1 /> : <GiHamburgerMenu />}
        </button>
       </div>
    </nav> 
    </div>
  <div>
     <Routes>
        <Route path="/" element={<Navbar />} />
        <Route path="/services" element={<Card />} />
        <Route path="/blog" element={<Slidecard />} />
        <Route path="/contact" element={<Formcomp />} />
        <Route path="/about" element={<Footer />} />
      </Routes>
  </div>
    </div>
  )
}

export default NavTop
