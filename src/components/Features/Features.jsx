import React from 'react';
import styled from 'styled-components';
import { IoPerson, IoBagHandleSharp } from "react-icons/io5";
import { FaLock, FaRegStar, FaHeadset } from "react-icons/fa6";
import { TbBrandBooking } from "react-icons/tb";

const featuresData = [
  { id: 1, title: "Trusted Professionals", description: "Our professionals are verified and trusted, ensuring quality service every time.", icon: <IoPerson /> },
  { id: 2, title: "Wide Range of Services", description: "We offer a diverse range of services, catering to all your personal and business needs.", icon: <IoBagHandleSharp />},
  { id: 3, title: "Secure Payments", description: "Enjoy peace of mind with secure payments processed only after the service is complete.", icon: <FaLock /> },
  { id: 4, title: "Quick Booking", description: "Quickly and easily book your services with just a few simple clicks.", icon: <TbBrandBooking /> },
  { id: 5, title: "Verified Reviews", description: "Make informed decisions by reading genuine, verified reviews from our satisfied customers.", icon:<FaRegStar />},
  { id: 6, title: "Customer Support", description: "Our dedicated support team is available around the clock to assist you whenever needed.", icon:<FaHeadset /> },

];

const Features = () => {
  return (
    <MainContainer>
      <div className="main">
       
        <div className="heading">
          <div className="heading-section">
            Features & Benefits<span className='bot'>.</span>
          </div>
          <div className="paragraph">
            Discover the key features and benefits of joining XtremeSkills Marketplace. Whether you're looking for a skilled professional or offering your services, our platform offers you the best experience.
          </div>
        </div>
        <div className="points">
          {featuresData.map((feature) => (
            <div className="box" key={feature.id}>
              <div className="boxcontent">
                <div className="icon">{feature.icon}</div>
                <div className="ipoints">{feature.id}. {feature.title}</div>
              </div>
              <div className="iparagraph">{feature.description}</div>
            </div>
          ))}
        </div>
      </div>
    </MainContainer>
  );
};

export default Features;

const MainContainer = styled.div`
  width: 100%;
  height: auto;
  background-color: #ffe0b2;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 0;

  .main {
    width: 90%;
    max-width: 1216px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 32px;
  }
  
  .heading {
    text-align: center;
  }
  
  .heading-section {
    font-weight: 700;
    font-size: 60px;
    line-height: 72px;
  }
  
  .bot {
    color: #ff9700;
  }
  
  .paragraph {
    font-size: 24px;
    color: #344054;
  }
  
  .points {
    display: grid;
    gap: 40px;
    grid-template-columns: repeat(2, 1fr);
  }
  
  .box {
    height: 180px;
    background-color: white;
    border-radius: 24px;
    padding: 20px;
  }
  
  .boxcontent {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 10px;
  }
  
  .icon {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background-color: black;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;
  }
  
  .ipoints {
    font-size: 36px;
    font-weight: 600;
    line-height: 44px;
    letter-spacing: -2%;
  }
  
  .iparagraph {
    margin-top: 10px;
    font-size: 20px;
    color: #344054;
    margin-top: 20px;
  }

  @media (max-width: 1024px) {
    .points {
      grid-template-columns: 1fr;
    }
    .heading-section {
      font-size: 48px;
    }
    .paragraph {
      font-size: 20px;
    }
  }

  @media (max-width: 768px) {
    .heading-section {
      font-size: 36px;
    }
    .paragraph {
      font-size: 18px;
    }
    .box {
      height: auto;
      padding: 16px;
    }
  }

  @media (max-width: 480px) {
    .heading-section {
      font-size: 28px;
    }
    .paragraph {
      font-size: 16px;
    }
    .ipoints {
      font-size: 20px;
    }
    .iparagraph {
      font-size: 16px;
    }
  }
`;