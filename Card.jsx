import React from 'react'
import {motion} from 'framer-motion'
function Card() {
  return (
    <div id='cardid'>
    <div className='container'>
     <motion.div 
      initial={{opacity: 0, scale:1}}
      transition={{duration: 0.8}}
      whileInView={{opacity: 1, scale:1, y:-20}}
      drag
     className='card'>
    <img src="/cardicon1.svg" alt="menu" width="90" height="90" />
    <h2 className='card-h2'>Webside Development</h2>
    <p className='card-p'>
     we make your website user-friendly, responsive, and optimized. We offer quality web development services at affordable prices.
    </p>
     </motion.div>
      <motion.div 
      initial={{opacity: 0, scale:1}}
      transition={{duration: 0.8}}
      whileInView={{opacity: 1, scale:1, y:-20}}
      drag
       className='card'>
    <img src="/cardicon2.svg" alt="menu" width="90" height="90" />
    <h2 className='card-h2'>Application Development</h2>
    <p className='card-p'>
      Unlock the potential of your ideas with our expert application development services. From concept to code, we craft innovative and user-friendly applications that cater to your unique needs.
    </p>
     </motion.div>
      <motion.div 
       initial={{opacity: 0, scale:1, }}
      transition={{duration: 0.8}}
      whileInView={{opacity: 1, scale:1, y:-20}}
      drag
      className='card'>
    <img src="/cardicon3.svg" alt="menu" width="90" height="90" />
    <h2 className='card-h2'>Social Media Marketing</h2>
    <p className='card-p'>
      We have digital experts to grow and promote your business and reach a wider audience on various digital platforms.
    </p>
     </motion.div>
      <motion.div
       initial={{opacity: 0, scale:1}}
      transition={{duration: 0.8}}
      whileInView={{opacity: 1, scale:1, y:-20}}
      drag
      className='card'>
    <img src="/cardicon4.svg" alt="menu" width="90" height="90" />
    <h2 className='card-h2'>Digital Marketing</h2>
    <p className='card-p'>
      We have digital experts to grow and promote your business and reach a wider audience on various digital platforms.
    </p>
     </motion.div>
     <motion.div
      initial={{opacity: 0, scale:1}}
      transition={{duration: 0.8}}
      whileInView={{opacity: 1, scale:1, y:-20}}
      drag
      className='card'>
    <img src="/cardicon5.svg" alt="menu" width="90" height="90" />
    <h2 className='card-h2'>SEO</h2>
    <p className='card-p'>
     We will help you to improving the visibility and ranking of your website in search engine results. By following best practices, you can attract more organic traffic and increase your online presence.
    </p>
     </motion.div>
     <motion.div
      initial={{opacity: 0, scale:1}}
      transition={{duration: 0.8}}
      whileInView={{opacity: 1, scale:1, y:-20}}
      drag
      className='card'>
    <img src="/cardicon6.svg" alt="menu" width="90" height="90" />
    <h2 className='card-h2'>Branding</h2>
    <p className='card-p'>
    A well-defined and consistent brand image can help you stand out, build trust, and convey your message to target audience and help in grow startup and business.         
    </p>
     </motion.div>
    </div>
    </div>
  )
}

export default Card
