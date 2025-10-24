import React from 'react';


import {Footer ,Blog, Paid,Features,Header, About } from './containers';


import{ CTA ,Brand, Navbar} from './components';
import './App.css';


const App = () => {
  return (


   
   

   <div className="App">
    <div className="gradient__bg">
      <Navbar />
      <Header />
    </div>
    <Brand />
    <About />
    <Features />
    <Paid/>
    <CTA />
   <Blog />
    <Footer />  
  
    
    </div>


      

    
  
    
  )
}





export default App