import React from "react";
import styled from "styled-components";
import { IoSearchSharp } from "react-icons/io5";
import { BsPersonCheckFill } from "react-icons/bs";
import { AiOutlineSetting } from "react-icons/ai";
const Container = styled.div`
  background-color: ${({ bgColor }) => bgColor || "#fbe2b3"};
  padding: 60px 116px;
  gap: 36px;
  min-height: 714.37px;
 
  
  display: flex;
  align-items: center;
  justify-content: center;
  padding-bottom: 0px;
  padding-left: 0px;

  @media (max-width: 1280px) {
    padding: 40px 60px;
  }

  @media (max-width: 768px) {
    padding: 30px 20px;
  }

  .internal {
    width: 100%;
    max-width: 1280px;
    height: auto;
  }

  .heading {
    width: 100%;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 48px;
    
    @media (max-width: 768px) {
      margin-bottom: 30px;
    }
  }

  .head {
    width: auto;
    height: auto;
    font-weight: 700;
    font-size: 60px;
    line-height: 72px;
    letter-spacing: -2%;
    text-align: center;

    @media (max-width: 768px) {
      font-size: 40px;
      line-height: 48px;
    }

    @media (max-width: 480px) {
      font-size: 32px;
      line-height: 38px;
    }
  }

  .paragraph {
    text-align: center;
    font-weight: 400;
    font-size: 24px;
    line-height: 32px;
    padding: 0 20px;

    @media (max-width: 768px) {
      font-size: 20px;
      line-height: 28px;
    }

    @media (max-width: 480px) {
      font-size: 16px;
      line-height: 24px;
    }
  }

  .points {
    width: 100%;
    height: auto;
    gap: 38px;
    margin-top: 48px;
    display: flex;
    flex-wrap: wrap;

    @media (max-width: 1024px) {
      flex-direction: column;
      align-items: center;
      gap: 30px;
    }
  }

  .mainpoints {
    width: 100%;
    max-width: 642px;
    height: auto;
    gap: 24px;
  }

  .pointone {
    width: 100%;
    height: auto;
    gap: 24px;
    display: flex;
    margin-top: 20px;

    @media (max-width: 480px) {
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 15px;
    }
  }

  .icon {
    width: 64px;
    height: 64px;
    border-radius: 96px;
    background-color: #000000;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 900;
    font-size: 30px;
    line-height: 100%;
    flex-shrink: 0;

    @media (max-width: 480px) {
      width: 50px;
      height: 50px;
      font-size: 24px;
    }
  }

  .text {
    width: calc(100% - 88px);
    height: auto;
    padding-top: 2.79px;
    gap: 12px;

    @media (max-width: 480px) {
      width: 100%;
      padding-top: 0;
    }

    h {
      font-family: "Bricolage Grotesque", sans-serif;
      font-size: 32px;
      font-weight: 700;
      line-height: 100%;
      display: block;
      margin-bottom: 10px;

      @media (max-width: 768px) {
        font-size: 26px;
      }

      @media (max-width: 480px) {
        font-size: 22px;
      }
    }

    p {
      font-weight: 400;
      font-size: 20px;
      line-height: 32px;

      @media (max-width: 768px) {
        font-size: 16px;
        line-height: 24px;
      }
    }
  }

  .image {
    width: 100%;
    max-width: 600px;
    height: 390.37px;
    border-radius: 12px;
    overflow: hidden;

    @media (max-width: 768px) {
      height: 300px;
    }

    @media (max-width: 480px) {
      height: 250px;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }
  .bot{
    color: #ff9700;
  }
`;


const About = ({ bgColor }) => {
  return (
    <Container bgColor={bgColor}>
      <div className="internal">
        <div className="heading">
          <div className="head">
            About XtremeSkills<span className="bot">.</span>
          </div>
          <div className="paragraph">
            XtremeSkills Marketplace connects skilled professionals with clients
            looking for trusted services. From creative work to home repairs, we
            provide a seamless platform to discover, hire, and collaborate with
            experts.
          </div>
        </div>
        <div className="points">
          <div className="mainpoints">
            <div className="pointone">
              <div className="icon">
                <IoSearchSharp />
              </div>
              <div className="text">
                <h>Easy Access</h>
                <p>Effortlessly navigate through multiple categories. Find services tailored to your specific needs.</p></div>
            </div>
            <div className="pointone">
              <div className="icon">
                <BsPersonCheckFill />
              </div>
              <div className="text">
                <h>Trusted Professionals</h>
                <p>Work with verified experts who deliver quality. Each professional is vetted for your peace of mind.</p></div>
            </div>
            <div className="pointone">
              <div className="icon">
                <AiOutlineSetting />
              </div>
              <div className="text">
                <h>Diverse Services</h>
                <p>From creative to technical and household needs. Discover professionals ready to assist you.</p></div>
            </div>
          </div>
          <div className="image">
            <img src="./images/eng.png" alt="" />
          </div>
        </div>
      </div>
    </Container>
  );
};

export default About;
