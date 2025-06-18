import React from 'react'
import styled from 'styled-components';
import { FaArrowRight } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Mainpage = () => {
  return (
    <Maincontent>
       <div className="content">
         <div className="info">
           <div className="heading">
            <p>Your gateway to trusted <span className='highlight'>professionals</span> and career growth</p>
           </div>
           <div className="info-text">
            <p>Your one-stop platform to explore jobs, find skilled professionals, and grow your career.</p>
           </div>
           <div className="button">
            {/* <button className='one'>Get Started <FaArrowRight /></button> */}
            <button className='two'><Link to="/service">Explore Services</Link></button>
           </div>
         </div>
         <div className="image">
           <img src="./images/imag.png" alt="Illustration" />
         </div>
       </div>
    </Maincontent>
  )
}

export default Mainpage;

const Maincontent = styled.div`
  background-color: #41499e;
  width: 100%;
  min-height: 590px;
  border-bottom-right-radius: 50px;
  border-bottom-left-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  .content {
    width: 100%;
    max-width: 1280px;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 50px;
    padding: 20px;
  }

  .info {
    max-width: 640px;
    
    flex: 1;
  }

  .heading {
    font-weight: 700;
    font-size: 64px;
    line-height: 80px;
    color: white;
    margin-bottom: 10px;

    @media (max-width: 768px) {
      font-size: 40px;
      line-height: 50px;
    }

    @media (max-width: 480px) {
      font-size: 32px;
      line-height: 40px;
    }
  }

  .highlight {
    color: #ff9700;
    text-decoration: underline;
  }

  .info-text {
    font-weight: 400;
    font-size: 24px;
    line-height: 32px;
    color: white;
    margin-top: 20px;

    @media (max-width: 768px) {
      font-size: 20px;
      line-height: 28px;
    }

    @media (max-width: 480px) {
      font-size: 16px;
      line-height: 24px;
    }
  }

  .button {
    
    
   
    margin-top: 30px;
  }

  button {
    width: 191px;
    height: 60px;
    border-radius: 40px;
    border: none;
    font-weight: 600;
    font-size: 18px;
    line-height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    gap: 8px;

    @media (max-width: 480px) {
      width: 100%;
      height: 50px;
      font-size: 16px;
    }
  }

  .image {
    width: 100%;
    max-width: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .image img {
    width: 100%;
    height: auto;
    object-fit: cover;
    border-radius: 20px;
  }
  .two a{
    text-decoration: none;
    color: inherit;
  }
`;

