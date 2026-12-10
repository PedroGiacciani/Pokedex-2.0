import React, { Children } from 'react';

import './Button.css'

const Button = ({children, onClick, variant=''}) => {
    return (  
        <button className={`btn btn-${variant}`} onClick={onClick} >
            {children}
        </button>
    );
}
 
export default Button;