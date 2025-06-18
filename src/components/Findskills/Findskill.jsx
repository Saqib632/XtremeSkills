import React from 'react';
import styled from "styled-components";
import { Link } from 'react-router-dom';
const Main = styled.div`
  width: 100%;
  height: 456px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
`;

const Container = styled.div`
  width: 90%;
  max-width: 1216px;
  padding: 40px;
  border-radius: 30px;
  gap: 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #FF9700;
  position: relative;
  text-align: center;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.1) 0px,
      rgba(255, 255, 255, 0.1) 2px,
      transparent 2px,
      transparent 20px
    );
    pointer-events: none;
  }
`;

const Info = styled.div`
  max-width: 816px;

  p {
    font-weight: 400;
    font-size: 18px;
    line-height: 28px;

    @media (min-width: 768px) {
      font-size: 24px;
      line-height: 32px;
    }
  }
`;

const Heading = styled.div`
  font-weight: 600;
  font-size: 32px;
  line-height: 42px;
  letter-spacing: -2%;
  
  @media (min-width: 768px) {
    font-size: 48px;
    line-height: 60px;
  }
`;

const Button = styled.div`
  width: 100%;
  max-width: 314px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  
  @media (max-width: 480px) {
    flex-direction: column;
    gap: 15px;
  }
`;

/*const One = styled.button`
  width: 100%;
  max-width: 150px;
  height: 48px;
  border-radius: 40px;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  background-color: #1a237e;
  color: white;
  border: none;
  cursor: pointer;
`;*/

const Two = styled.button`
  width: 100%;
  max-width: 148px;
  height: 48px;
  border-radius: 40px;
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  color: white;
  background-color: black;
  border: none;
  cursor: pointer;
   a{
    text-decoration: none;
    color: inherit;
  }
`;

const Findskill = () => {
  return (
    <Main>
      <Container>
        <Info>
          <Heading>Find Skilled Experts Nearby</Heading>
          <p>Connect with top local professionals for your needs. Join XtremeSkills Marketplace and get started now.</p>
        </Info>
        <Button>
          {/* <One>Get Started</One> */}
          <Two><Link to="/terms">Learn More</Link></Two>
        </Button>
      </Container>
    </Main>
  );
};

export default Findskill;
