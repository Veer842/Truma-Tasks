import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './component/navbar.jsx'
import Card from './component/Card.jsx'
import Slidecard from './component/Slidecard.jsx'
import ButtonCard from './component/ButtonCard.jsx'
import Icon from './component/Icon.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import Scrollcard from './component/Scrollcard.jsx'
import Qacomp from './component/Qacomp.jsx'
import Onebtncomp from './component/Onebtncomp.jsx'
import Formcomp from './component/Formcomp.jsx'
import Footer from './component/Footer.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <Navbar/>
    <Card/>
    <ButtonCard/>
  <Slidecard />
  <Icon/>
   <Scrollcard/>
  <Onebtncomp/>
  <Formcomp />
  <Footer/>
  </BrowserRouter>
  </StrictMode>,
)
