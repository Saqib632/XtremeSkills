import React from "react";
import styled from "styled-components";
import { IoLocationSharp,IoMail } from "react-icons/io5"
import { FaPhone,FaLinkedin,FaYoutube  } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdFacebook } from "react-icons/md";
import { Link } from "react-router-dom";

const Main = styled.div`
  width: 100%;
  
  height: auto;
  min-height: 468px;
  padding: 64px 0;
  background-color: #f2f4f7;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 120px;
  
`;

const Content = styled.div`
  width: 100%;
  max-width: 1280px;
  height: auto;
  padding: 0 116px;
  display: flex;
  justify-content: space-between;
  gap: 48px;

  @media (max-width: 1200px) {
    flex-direction: column;
    align-items: center;
    padding: 0 32px;
  }

  @media (max-width: 768px) {
    padding: 0 16px;
  }

  .info {
    flex: 1;
    max-width: 600px;
    display: flex;
    flex-direction: column;
    gap: 32px;

    @media (max-width: 1200px) {
      align-items: center;
      text-align: center;
    }
  }

  .image img {
    height: 64px;
    width: auto;
  }

  .points {
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }
  
  .navelements {
    width: 100%;
    

    @media (max-width: 1200px) {
      margin-left: 0;
    }
  }
  
  .navelements ul {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    list-style: none;
    padding: 0;

    @media (max-width: 1200px) {
      justify-content: center;
    }
  }
  
  ul li {
    font-weight: 500;
    font-size: 16px;
    line-height: 24px;
    
    cursor: pointer;
  }
  ul li a{
    text-decoration: none;
    color: #475467;
  }
  
  .subscribe {
    width: 375px;
    height: fit-content;
    border-radius: 20px;
    padding: 30px;
    background-color: #f9fafb;

    @media (max-width: 400px) {
      width: 100%;
    }
  }

  .data {
    width: 100%;
  }
`;

const Data = styled.div`
  width: 100%;
  margin-bottom: 30px;

  h {
    font-weight: 700;
    font-size: 30px;
    line-height: 32px;
    color: #182230;
    display: block;
    margin-bottom: 16px;
  }

  p {
    font-weight: 400;
    font-size: 20px;
    line-height: 24px;
    color: #475467;
  }
`;

const Mail = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  
  input {
    width: 100%;
    height: 44px;
    border: 1px solid #eaecf0;
    border-radius: 10px;
    padding: 5px 14px;
    font-size: 16px;
    line-height: 24px;
    outline: none;
    
    &:focus {
      border-color: #ff9700;
    }
  }
  
  button {
    width: 100%;
    height: 44px;
    border: none;
    border-radius: 40px;
    background-color: #ff9700;
    color: black;
    font-weight: 600;
    font-size: 16px;
    cursor: pointer;
    transition: background-color 0.2s;
    
    &:hover {
      background-color: #e68a00;
    }
  }
`;

const Footersecond = styled.div`
  width: 100%;
  max-width: 1280px;
  padding: 0 116px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 1200px) {
    flex-direction: column;
    gap: 24px;
    padding: 0 32px;
    text-align: center;
  }

  @media (max-width: 768px) {
    padding: 0 16px;
  }

  .p {
    font-weight: 400;
    font-size: 16px;
    line-height: 20px;
    color: #475467;
  }

  .icons {
    display: flex;
    gap: 32px;
    color: #98a2b3;
    font-size: 30px;
    
    & > * {
      cursor: pointer;
      transition: color 0.2s;
      
      &:hover {
        color: #ff9700;
      }
    }
  }
`;

const contactDetails = [
  { icon: <IoLocationSharp />, type: "Address", value: "1234 Street Name, City, Country" },
  { icon: <IoMail />, type: "Email", value: "info@xtremeskills.com" },
  { icon: <FaPhone />, type: "Phone", value: "+123 456 7890" }
];

const Footer = () => {
  return (
    <Main>
      <Content>
        <div className="info">
          <div className="image">
            <img src="/images/logotwo.png" alt="Company Logo" />
          </div>
          <div className="points">
            {contactDetails.map((contact, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "8px",
                  fontWeight: "400",
                  fontSize: "18px",
                  lineHeight: "28px",
                  color: "#475467"
                }}
                
              >
                <span>{contact.icon}</span>
                <span>{contact.value}</span>
              </div>
            ))}
          </div>
          
          <div className="navelements">
            <ul>
             <li><Link to="/">Home</Link></li>
              <li><Link to="/service">Services</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
            </ul>
          </div>
        </div>
        <div className="subscribe">
          <div className="data">
            <Data>
              <h>Get In Touch With Us!</h>
              <p>Stay up to date with the latest news, announcements, and articles</p>
            </Data>
            <Mail>
              <input type="email" placeholder="Enter your email" required aria-label="Email address" />
              <button>Subscribe</button>
            </Mail>
          </div>
        </div>
      </Content>
      <Footersecond>
         <div className="p"> 2025 XtremeSkills Marketplace. All rights reserved.</div>
         <div className="icons">
         <FaXTwitter />
          <FaLinkedin />
          <MdFacebook />
          <FaYoutube />
         </div>
      </Footersecond>
    </Main>
  );
};

export default Footer;
