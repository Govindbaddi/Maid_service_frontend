import React from 'react';
import './index.css';
import Header from './components/Header';
import Interface from './pages/guest/Interface';
import Servicess from './pages/guest/Servicess';
import Whyus from './pages/guest/Whyus';
import HowItWorks from './pages/guest/HowItWorks';
import Footerr from './pages/guest/Footerr';
import Aboutus from './pages/guest/Aboutus';

const App = () => {
  return (
    <>
      <Interface/>
      <Servicess/>
      <Whyus/>
      <HowItWorks/>
      <Aboutus/>
      <Footerr/>
      </>
  );
};

export default App;