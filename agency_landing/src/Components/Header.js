import React from 'react';
import Image from './Image'
// import Image_logo from '../Assets/Logo.png'

class Header extends React.Component{
    render(){
        return(<header>
            <Image />
            <h1>Hi!</h1>
        </header>);
    }
}

export default Header