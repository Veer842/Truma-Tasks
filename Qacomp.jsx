import React from "react";
import { useState } from "react";
function Qacomp() {
 const[opensf, setOpensf] = useState(false)
 const[opense, setOpense] = useState(false)
 const[opentr, setOpentr] = useState(false)
 const[openfro, setOpenfro] = useState(false)

 

 const handleClick = (e)=>{
console.log(e.target.id)
if(e.target.id ==='first'){
    setOpensf(!opensf)
}
if(e.target.id ==='second'){
    setOpense(!opense)
}
if(e.target.id ==='thard'){
    setOpentr(!opentr)
}
if(e.target.id ==='forth'){
    setOpenfro(!openfro)
}
 }
  return (
    <div id="qacomp">
      <div className="mainqa">
        <h1> FAQ`s</h1>
      </div>
      <div className="taskclick">
        <div className="clickdiv" onClick={handleClick}>
          <button id="first">What is web domain and hosting?</button>
        {opensf ? 
          <div className="subdivp">
            <p>
              A web domain is the unique address of your website, like
              www.example.com, that people type to find you online. Web hosting
              is the service that stores your website’s files on a server and
              makes them accessible on the internet. Together, a domain and
              hosting allow your website to be live and visible to everyone
              around the world.
            </p> 
          </div>: ""}
        </div>

        <div className="clickdiv" onClick={handleClick}>
          <button id="second">Which server is best for websites linux or window?</button>
          {opense ?
          <div className="subdivp">
            <p>
              Linux servers are the most popular choice for hosting websites
              because they are reliable, secure, and cost-effective. They
              support popular technologies like PHP, MySQL, WordPress, and more.
              Windows servers are better suited for websites that require
              Microsoft technologies like ASP.NET, MSSQL, or Windows-specific
              applications. For most websites, especially blogs, e-commerce
              stores, and business sites, Linux hosting is usually the best and
              most affordable option.
            </p>
          </div> : "" }
        </div>

        <div className="clickdiv" onClick={handleClick}>
          <button id="thard">
            Google cloud or Amazon server which one is best and fast?
          </button>
          {opentr ?
          <div className="subdivp">
            <p>
              Both Google Cloud and Amazon Web Services (AWS) are powerful and
              trusted platforms for hosting websites and apps. Google Cloud is
              known for its speed, simple interface, and strong network
              performance, especially for AI, data, and modern web apps. AWS is
              the largest cloud provider, offering a wider range of services,
              high reliability, and better global coverage. If you want ease of
              use and fast performance, Google Cloud is great. If you need more
              features, flexibility, and scalability, AWS is often the better
              choice.
            </p>
          </div>: ""}
        </div>

        <div className="clickdiv" onClick={handleClick}>
          <button id="forth">Why organic SEO is important for all businesses?</button>
          {openfro ?
          <div className="subdivp">
            <p>
              Organic SEO Search Engine Optimization helps businesses appear
              naturally in search engine results without paying for ads. It
              builds long-term visibility, trust, and credibility with
              customers. A strong organic SEO strategy brings more website
              traffic, better-quality leads, and higher conversion rates. Unlike
              paid advertising, the results of SEO last longer and cost less
              over time, making it essential for businesses that want
              sustainable growth and a strong online presence.
            </p>
          </div>
          : "" }
        </div>
      </div>
    </div>
  );
}

export default Qacomp;
