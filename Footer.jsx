import React from "react";
import { FaFacebook } from "react-icons/fa";
import { TbBrandLinkedinFilled } from "react-icons/tb";
import { FaSquareInstagram } from "react-icons/fa6";
import { ImTelegram } from "react-icons/im";
import {motion} from 'framer-motion'

function Footer() {
  return (
    <div id="footer">
        <motion.div
        initial={{opacity: 0, scale:1}}
      transition={{duration: 0.8}}
      whileInView={{opacity: 1, scale:1, y:-20}}
      drag
         className="footer">
      <div className="w-[350px] flex flex-col gap-6">
        <img src="/Verman orignal-01.png" alt="logo" width='140px' />
        <p className="">
          We are a future-ready IT company focused on delivering smart,
          scalable, and secure technology solutions. Our mission is to simplify
          digital transformation and help businesses stay ahead.
        </p>
        <h2>Follow Us</h2>
        <div className="fotcon flex flex-wrap justify-left align-middle gap-3">
       <a href="/"><FaFacebook /></a>
       <a href="/"><TbBrandLinkedinFilled /></a>
       <a href="/"><FaSquareInstagram /></a>
        </div>
      </div>
      <div className="w-[200px]">
        <h3>Service</h3>
        <p>Web Design</p>
        <p>App Developement</p>
        <p>Cloud Services</p>
        <p>Domain adn Hosting</p>
        <p>Seo Optimization</p>
        <p>Social Media</p>
      </div>
      <div className="w-[200px]">
        <h3>Information</h3>
        <p>About</p>
        <p>Pricing</p>
        <p>Team</p>
        <p>Portfolio</p>
        <p>FAQs</p>
        <p>Team</p>
        <p>Blogs</p>
        <p>Blog Details</p>
        <p>Coming Soon</p>
        <p>Terms & conditions</p>
        <p>Privacy Policy</p>
      </div>
      <div className="w-[360px]">
<h3>Contacts</h3>
<p>WEst Tower, Indore,India</p>
<p>+91 9289337225</p>
<p>conract@varman.com</p>
<h3>Newsletter</h3>
<p>Don`t miss to subscribe to our new feed, kindly fill the form below</p>
  <div className="lastfoot">
 <input type="text" placeholder="name" className="bg-white p-2 rounded-2xl text-black"/>
  <span><ImTelegram /></span>
  </div>
 
      </div>
       </motion.div>
    </div>
  );
}

export default Footer;
