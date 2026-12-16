import React from 'react';

import './Header.css'

const Header = ({onClick, className}) => {
    return ( 
        <div className="header">
            <button className="btn-back" onClick={onClick}>
                <i className="fa-solid fa-caret-left"></i>Back
            </button>
        </div>
    );
}
 
export default Header;