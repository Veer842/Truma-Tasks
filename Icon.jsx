import React from 'react'

function Icon() {
  return (
    <div id='iconid'>
     <div className='icondiv'>
        <div className='iconsubdiv'>
            <div>
                <img src="/icon1.svg" alt="icons"  />
            </div>
            <h1>Best Consulting</h1>
        </div>

        <div className='iconsubdiv'>
            <div>
                <img src="/icon2.svg" alt="icons" width='90' height='90' />
            </div>
            <h1>Marketing growth</h1>
        </div>

          <div className='iconsubdiv'>
            <div>
                <img src="/icon3.svg" alt="icons" width='90' height='90' />
            </div>
            <h1>On time services</h1>
        </div>
     </div>
    </div>
  )
}

export default Icon
