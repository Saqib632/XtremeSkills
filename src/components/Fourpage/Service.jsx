import React from 'react';
import styled from 'styled-components';
import Findskill from '../Findskills/Findskill';
import { IoSearch } from "react-icons/io5";
const Header = styled.div`
  width: 100%;
  height: auto;
  min-height: 296px;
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
const Services = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 64px 0;
  background: #fff;
`;

const CardContainer = styled.div`
  width: 1280px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, auto);
  gap: 36px;
  padding: 32px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

const Card = styled.div`
  
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  height: 100%;
  background-color: #f2f4f7;

  img {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }

  .card-content {
    padding: 20px;
    

    h3 {
      font-size: 28px;
      font-weight: 600;
      margin-bottom: 16px;
    }

    p {
      font-size: 16px;
      line-height: 1.5;
      color: #344054;
    }
  }
`;
const services = [
  {
    title: "Plumbing",
    description:
      "Need plumbing repairs or installations? Our network of skilled plumbers is ready to help with leaks, pipe installations, and maintenance.",
    image: "/images/laber.png",
  },
  {
    title: "Carpentry",
    description:
      "Whether it's furniture assembly, custom designs, or repairs, our professional carpenters can bring your ideas to life.",
    image: "/images/carpainter.png",
  },
  {
    title: "Painting",
    description:
      "Revamp your space with the help of our skilled painters, offering both interior and exterior painting services for your home or office.",
    image: "/images/painter.png",
  },
  {
    title: "Cleaning",
    description:
      "Whether you need regular home cleaning or deep cleaning services, our expert cleaners ensure a spotless environment.",
    image: "/images/cleaning.png",
  },
  {
    title: "Electrical",
    description:
      "From rewiring to electrical repairs, our electricians ensure your home or office is safely powered with top-quality service.",
    image: "/images/electrical.png",
  },
  {
    title: "Mechanical",
    description:
      "Certified mechanics for vehicle repairs and maintenance. Get your car running like new again!",
    image: "/images/electrical.png",
  },
];

const Search = styled.div`
  background-color: white;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 40px;
  border: 1px solid #e0e0e0;
  transition: border-color 0.3s ease;
  width: 100%;
  max-width: 300px;

  &:hover {
    border-color: #bdbdbd;
  }

  

  svg {
    color: #9e9e9e;
    font-size: 1.2rem;
    flex-shrink: 0;
  }

  input {
    border: none;
    outline: none;
    width: 100%;
    font-size: 1rem;
    background: transparent;

    &::placeholder {
      color: #9e9e9e;
      opacity: 1;
    }

    &:focus {
      outline: none;
    }
  }
`;
const Service = () => {
  return (
    <>
    <Header>
        <Inside>
          <Heading>Our Services</Heading>
          <Paragraph>
          Find the right expert for your needs!
          </Paragraph>
          <Search>
  <IoSearch />
  <input 
    type="text" 
    placeholder="Search" 
    aria-label="Search input"
  />
</Search>
          
        </Inside>
      </Header>
      <Services>
      <CardContainer>
        {services.map((service, index) => (
          <Card key={index}>
            <img src={service.image} alt={service.title} />
            <div className="card-content">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          </Card>
        ))}
      </CardContainer>
    </Services>
    <Findskill />
    </>
  );
};

export default Service;
