import React from "react";
import { motion } from "framer-motion";
function Slidecard() {
  return (
    <div id="slidecards">
      <motion.div 
       initial={{opacity:0, scale:1}} 
    transition={{duration: 0.4}}
    whileInView={{opacity:1, scale:1, y:-40}}
    drag
      className="slidetext w-[100%] h-[60px]  flex justify-center align-middle">
        <h1 className="text-3xl font-semibold t">Why Choose Us</h1>
      </motion.div>
      <motion.div
       initial={{opacity:0, scale:1}} 
    transition={{duration: 0.4}}
    whileInView={{opacity:1, scale:1, y:-40}}
    drag
       className="allcard">
        <div className="cardFist">
          <div className="mainCard">
            <div>
              <h2 className="mainCard-h2">Experience</h2>
              <span className="mainCard-span">
                Services that are competitively priced or cheaper than those
                offered by other companies
              </span>
            </div>
            <div className="mainCard-img">
              <img src="/cardimg1.svg" alt="image" width="90" height="90" />
            </div>
          </div>

          <div className="mainCard">
            <div>
              <h2 className="mainCard-h2">Product</h2>
              <span className="mainCard-span">
                Services that are competitively priced or cheaper than those
                offered by other companies
              </span>
            </div>
            <div className="mainCard-img">
              <img src="/cardimg2.svg" alt="image" width="90" height="90" />
            </div>
          </div>

          <div className="mainCard">
            <div>
              <h2 className="mainCard-h2">Approach</h2>
              <span className="mainCard-span">
                Services that are competitively priced or cheaper than those
                offered by other companies
              </span>
            </div>
            <div className="mainCard-img">
              <img src="/cardimg3.svg" alt="image" width="90" height="90" />
            </div>
          </div>
        </div>
        <div className="cardSecond">
          <img src="/mainImage.jpg" alt="" />
        </div>
        <div className="cardtree">
          <div className="mainCard">
            <div className="mainCard-img">
              <img src="/cardimg4.svg" alt="image" width="90" height="90" />
            </div>
            <div>
              <h2 className="main-h2">Pricing</h2>
              <span className="main-span">
                Services that are competitively priced or cheaper than those
                offered by other companies
              </span>
            </div>
          </div>

          <div className="mainCard">
            <div className="mainCard-img">
              <img src="/cardimg5.svg" alt="image" width="90" height="90" />
            </div>
            <div>
              <h2 className="main-h2">Delivery</h2>
              <span className="main-span">
                Services that are competitively priced or cheaper than those
                offered by other companies
              </span>
            </div>
          </div>

          <div className="mainCard">
            <div className="mainCard-img">
              <img src="/cardimg6.svg" alt="image" width="90" height="90" />
            </div>
            <div>
              <h2 className="main-h2">Support</h2>
              <span className="main-span">
                Services that are competitively priced or cheaper than those
                offered by other companies
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default Slidecard;
