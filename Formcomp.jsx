import React from 'react'
import { useState } from 'react';

function SuccessMessage() {
    const[back, setBack]= useState(false)
  return (
    <div className=" w-full h-svh p-6 bg-green-100 text-green-800 rounded-xl shadow-md mt-4">
      <h2 className="text-xl font-semibold">✅ Form Submitted Successfully!</h2>
      <p>Thank you for filling out the form.</p>
      <button> <a href="/">click to goback on main page</a>
        </button>
    </div>
  );
}



function Formcomp() {
     const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    textArea: "",
  });

     const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

     const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
     
    <div id='fomcom'>
         <h1 className='w-full flex justify-center align-middle font-semibold
        text-2xl'>Contact Us</h1>
       <div className='allthing'>
    <div className='contact'>
        <p className='text-lg font-semibold'>Address:</p>
    <p> West Towe <br></br> Indore,India</p>
    <p className='text-lg font-semibold'>Phone:</p>
    <p>+91 1234567892</p>
    <p>+91 1234567803</p>
    <p className='text-lg font-semibold'>Email:</p>
    <p>info@varman.com</p> 
    </div>
     { !submitted ? 
    <div className='form'>
   

 <div className="formdiv">
    
        <form
          onSubmit={handleSubmit}
          className=""
        >
       
          <input
            type="text"
            name="name"
            placeholder="Name*"
            value={formData.name}
            onChange={handleChange}
            className="inputfs"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email*"
            value={formData.email}
            onChange={handleChange}
             className="inputsec "
            required
          />

          <input
            type="tel"
            name="subject"
            placeholder="Subject*"
            value={formData.subject}
            onChange={handleChange}
            className=" inputthard"
            required
          />

          <textarea
        value={formData.textArea}
        name= 'textArea'
        onChange={handleChange}
        rows={8}
        placeholder="Write your message*"
        className="textarea"
      />
          <button
            type="submit"
            className="btn-card"
          >
            Send Message
          </button>
        </form>
     
    </div>


    </div>
     : <SuccessMessage />}
      </div>
    </div>
     
  )
}

export default Formcomp;

