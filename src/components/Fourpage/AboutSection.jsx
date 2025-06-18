import React from "react";
import styled from "styled-components";
import About from "../About/About";
import Frequently from "../FrequentlyAQ/FrequentlyAQ";

const Header = styled.div`
  width: 100%;
  height: auto;
  min-height: 328px;
  padding: 64px 116px;
  background-color: #41499e;
  border-bottom-left-radius: 50px;
  border-bottom-right-radius: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;

  @media (max-width: 1200px) {
    padding: 48px 80px;
    min-height: 300px;
  }

  @media (max-width: 768px) {
    padding: 40px 32px;
    min-height: 280px;
    border-bottom-left-radius: 30px;
    border-bottom-right-radius: 30px;
  }

  @media (max-width: 480px) {
    padding: 32px 16px;
    min-height: 260px;
    border-bottom-left-radius: 20px;
    border-bottom-right-radius: 20px;
  }
`;

const Inside = styled.div`
  width: 100%;
  max-width: 1184px;
  height: auto;
  min-height: 168px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  margin: 0%;
  padding: 0%;

  @media (max-width: 768px) {
    gap: 16px;
  }
`;

const Heading = styled.h1`
  font-weight: 700;
  font-size: 72px;
  line-height: 80px;
  letter-spacing: -2%;
  color: white;
  margin: 0%;
  padding: 0%;
  text-align: center;

  @media (max-width: 1200px) {
    font-size: 60px;
    line-height: 68px;
  }

  @media (max-width: 768px) {
    font-size: 48px;
    line-height: 56px;
  }

  @media (max-width: 480px) {
    font-size: 36px;
    line-height: 44px;
  }
`;

const Paragraph = styled.p`
  color: white;
  font-weight: 400;
  font-size: 24px;
  line-height: 32px;
  margin: 0%;
  padding: 0%;
  text-align: center;

  @media (max-width: 1200px) {
    font-size: 22px;
    line-height: 30px;
  }

  @media (max-width: 768px) {
    font-size: 20px;
    line-height: 28px;
  }

  @media (max-width: 480px) {
    font-size: 18px;
    line-height: 26px;
  }
`;
const MissionVision = styled.div`
  width: 100%;
  height: auto; /* Adjust height dynamically */
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffe0b2;
  padding: 32px 16px; /* Responsive padding */

  @media (max-width: 768px) {
    padding: 24px 12px;
  }
`;

const Contant = styled.div`
  width: 100%;
  max-width: 1280px;
  height: auto;
  padding: 0 32px;
  gap: 48px;
  display: flex;
  flex-wrap: wrap; /* Allow wrapping on smaller screens */
  justify-content: center;
  align-items: center;

  @media (max-width: 1024px) {
    flex-direction: column; /* Stack elements in a column */
    align-items: center;
    gap: 24px;
  }
`;

const Image = styled.div`
  width: 583px;
  height: 396px;
  border-radius: 20px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 20px;
  }

  @media (max-width: 1024px) {
    width: 100%;
    max-width: 600px;
    height: auto; /* Adjust height dynamically */
  }
`;

const Information = styled.div`
  width: 585px;
  height: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
  

  @media (max-width: 1024px) {
    width: 100%;
    max-width: 600px;
    text-align: center;
  }
`;

const One = styled.div`
  width: 100%;
  height: auto;


  h {
    font-weight: 700;
    font-size: 36px;
    line-height: 44px;
    letter-spacing: -2%;
    color: #101828;
    
  }

  p {
    font-weight: 400;
    font-size: 20px;
    line-height: 30px;
    color: #233054;
    padding-top: 2.79px;
  }

  @media (max-width: 768px) {
    h {
      font-size: 28px;
      line-height: 36px;
    }
    p {
      font-size: 18px;
      line-height: 28px;
    }
  }
`;

const Two = styled(One)``; /* Reuse styles from One */


const AboutSection = () => {
  return (
    <>
      <Header>
        <Inside>
          <Heading>About Us</Heading>
          <Paragraph>
            XtremeSkills Marketplace connects skilled professionals with clients
            seeking trusted services. Whether you're a job seeker or a business,
            we provide a seamless platform for discovery, hiring, and
            collaboration.
          </Paragraph>
        </Inside>
      </Header>
      
      <About bgColor="white" />
      <MissionVision>
         <Contant>
          <Image>
          <img src="./images/writting.png" alt="" />
          </Image>
           <Information>
           <One>
           <h>Our Mission</h>
           <p>Our mission is to bridge the gap between talented professionals and clients who need expert services. We aim to create a marketplace where skills are the currency, and every connection made leads to success for both professionals and clients.</p>
           </One>
           <Two>
            <h>Our Vision</h>
            <p>We envision a future where anyone, anywhere, can access skilled professionals for any job. By empowering individuals through talent and innovation, we strive to revolutionize the gig economy for a better, more efficient world.</p>
           </Two>
           </Information>
         </Contant>
      </MissionVision>
      <Frequently />
    </>
  );
};

export default AboutSection;
