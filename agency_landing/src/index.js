import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './Components/Header';
import MainBlock from './Components/MainBlock';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<div>
  <Header />
  <MainBlock />
</div>);
