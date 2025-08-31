import React from 'react';
import styled from 'styled-components'
const Footer = () => {
    const Year = new Date();
   
    return (
        <footer>CopyRight &copy;{Year.getFullYear()}</footer>
    )
}
export default Footer;