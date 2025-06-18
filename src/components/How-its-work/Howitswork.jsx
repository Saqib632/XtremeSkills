import React from 'react';
import styled from 'styled-components';
import { TiTick } from "react-icons/ti";

const HowItsWork = () => {
  const steps = [
    "Create an Account",
    "Browse Services",
    "View Ratings & Reviews",
    "Book a Service",
    "Secure Payment",
  ];
  return (
    <MainContainer>
        <div>
          <div className="main">
            <div className="heading">
              <p>How it Works<span className='dot'>.</span></p>
            </div>
            <div className="paragraph">
              <p>Join XtremeSkills Marketplace to easily find skilled professionals and services for your needs. Whether you're a job seeker or a business, our platform connects you to experts for the job.</p>
            </div>
          </div>
          <div className="maintwo">
            <div className="image">
              <img src="./images/imageone.png" alt="" />
            </div>
            <div className="steps-container">
              <p className="steps-title">Easy Steps to Get Started</p>
              <p className="steps-description">
                Follow these simple steps to find the right service or professional for your needs:
              </p>
              <ul className="steps-list">
                {steps.map((step, index) => (
                  <li key={index} className="step-item">
                    <div className="icon"><TiTick /></div> {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
    </MainContainer>
  );
};

const MainContainer = styled.div`
  margin: 0 auto;
  width: 100%;
  max-width: 1512px;
  height: auto;
  min-height: 666px;
  padding: 64px 116px;
  background-color: white;
  overflow: hidden;
  
  @media (max-width: 1536px) {
    padding: 48px 80px;
  }
  
  @media (max-width: 1280px) {
    padding: 40px 60px;
  }
  
  @media (max-width: 1024px) {
    padding: 32px 40px;
  }
  
  @media (max-width: 768px) {
    padding: 24px 20px;
  }

  .main {
    width: 100%;
    max-width: 1280px;
    margin: 0 auto;
    gap: 46px;
    display: flex;
    
    @media (max-width: 1024px) {
      flex-direction: column;
      gap: 24px;
    }
  }
  
  .heading {
    width: 100%;
    max-width: 500px;
    height: auto;
    display: flex;
    align-items: center;
    margin-top: 20px;
    
    @media (max-width: 1024px) {
      width: 100%;
      max-width: 500px;
      height: auto;
    }
    
    p {
      font-weight: 700;
      font-size: 60px;
      line-height: 72px;
      
      @media (max-width: 1280px) {
        font-size: 50px;
        line-height: 62px;
      }
      
      @media (max-width: 1024px) {
        font-size: 40px;
        line-height: 52px;
      }
      
      @media (max-width: 768px) {
        font-size: 36px;
        line-height: 44px;
      }
    }
  }
  
  .dot {
    color: #ff9700;
  }
  
  .paragraph {
    width: 100%;
    max-width: 783px;
    height: auto;
    font-weight: 400;
    font-size: 24px;
    line-height: 32px;
    
    @media (max-width: 1024px) {
      font-size: 20px;
      line-height: 28px;
    }
    
    @media (max-width: 768px) {
      font-size: 18px;
      line-height: 26px;
    }
  }
  
  .maintwo {
    width: 100%;
    max-width: 1216px;
    height: auto;
    min-height: 396px;
    gap: 70px;
    margin: 50px auto 0;
    display: flex;
    justify-content: center;
    
    @media (max-width: 1280px) {
      padding: 0;
      gap: 40px;
    }
    
    @media (max-width: 1024px) {
      flex-direction: column;
      align-items: center;
      gap: 32px;
    }
  }
  
  .image {
    width: 100%;
    max-width: 583px;
    height: auto;
    aspect-ratio: 583/396;
    overflow: hidden;
    border-radius: 20px;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 20px;
      transition: transform 0.3s ease;
      
      &:hover {
        transform: scale(1.05);
      }
    }
  }
  
  .steps-container {
    width: 100%;
    max-width: 585px;
    height: auto;
    
    @media (max-width: 1024px) {
      width: 100%;
      max-width: 585px;
      height: auto;
    }
  }
  
  .steps-title {
    font-weight: 700;
    font-size: 36px;
    line-height: 44px;
    margin: 4px;
    
    @media (max-width: 768px) {
      font-size: 30px;
      line-height: 38px;
    }
  }
  
  .steps-description {
    font-weight: 400;
    font-size: 20px;
    line-height: 30px;
    
    @media (max-width: 768px) {
      font-size: 18px;
      line-height: 26px;
    }
  }
  
  .steps-list {
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 25px;
    
    @media (max-width: 768px) {
      gap: 20px;
    }
  }
  
  .step-item {
    font-weight: 400;
    font-size: 18px;
    line-height: 28px;
    display: flex;
    align-items: center;
    gap: 10px;
    
    @media (max-width: 768px) {
      font-size: 16px;
      line-height: 24px;
    }
  }
  
  .icon {
    width: 24px;
    height: 24px;
    color: white;
    background-color: #41499e;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    
    @media (max-width: 768px) {
      width: 20px;
      height: 20px;
    }
  }
`;

export default HowItsWork;
