import React from "react";

function ButtonCard() {
  return (
    <div id="btncard">
    <div className="w-[100%] flex justify-center align-middle ">
        <h1 className="text-3xl">
            Our Portfolio
        </h1>
    </div>
      <div className="w-[100%] flex flex-wrap justify-center align-middle combobtn">
        <button className="btn-card">All</button>
        <button className="btn-card">App Design</button>
        <button className="btn-card">App Developer</button>
        <button className="btn-card">Branding</button>
        <button className="btn-card">It Solution</button>
      </div>

      <div className="allcard-img">
        
        <div className="cardig col-lg-4 col-md-6 col-sm-15 mb-4">
            <img src="/img1.jpg" alt="" width='100%' height='auto'/>
        </div>
         <div className="cardig col-lg-4 col-md-6 col-sm-15 mb-4">
            <img src="/img2.jpg" alt="" width='100%' height='auto' />
        </div>
         <div className="cardig col-lg-4 col-md-6 col-sm-15 mb-4">
            <img src="/img3.jpg" alt="" width='100%' height='auto' />
        </div>
         <div className="cardig col-lg-4 col-md-6 col-sm-15 mb-4">
            <img src="/img4.jpg " alt="" width='100%' height='auto' />
        </div>
         <div className="cardig col-lg-4 col-md-6 col-sm-15 mb-4">
            <img src="/img5.jpg" alt="" width='100%' height='auto' />
        </div>
         <div className="cardig col-lg-4 col-md-6 col-sm-15 mb-4">
            <img src="/img6.jpg" alt="" width='100%' height='auto' />
        </div>
      </div>
    </div>
  );
}

export default ButtonCard;
