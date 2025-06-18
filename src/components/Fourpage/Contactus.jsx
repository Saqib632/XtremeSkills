import React from "react";
import styled from "styled-components";
import Frequently from "../FrequentlyAQ/FrequentlyAQ";
import Findskill from '../Findskills/Findskill';
const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: white;
`;

const FormWrapper = styled.div`
  background: white;
  padding: 2rem;
  width: 100%;
  max-width: 400px;
`;

const Title = styled.h2`
  font-size: 1.5rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.h3`
  font-size: 0.875rem;
  color: #2563eb;
  text-align: center;
`;

const Description = styled.p`
  color: #4b5563;
  text-align: center;
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  color: #374151;
  
  margin-bottom: 0.25rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  margin-bottom: 1rem;
  outline: none;
  transition: border-color 0.2s ease-in-out;

  &:focus {
    border-color: #2563eb;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  height: 100px;
  margin-bottom: 1.5rem;
  outline: none;
  transition: border-color 0.2s ease-in-out;

  &:focus {
    border-color: #2563eb;
  }
`;

const Button = styled.button`
  width: 107%;
  height: 44px;
  background: #1a237e;
  color: white;
  padding: 10px 18px;
  border-radius: 40px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: background 0.2s ease-in-out;

  &:hover {
    background: #1e40af;
  }
`;
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

const ContactSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #ffe0b2;
  padding-top: 64px;
  padding-bottom: 64px;
 
  width: 100%;
  
  margin: auto;
  gap: 48px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const ContactCard = styled.div`
  flex: 1;
  text-align: center;
`;

const IconWrapper = styled.div`
  background-color: #ff9700;
  color: white;
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  margin: 0 auto 10px;
  font-size: 20px;
`;

const ContactTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 5px;
  color: #182230;
`;

const ContactText = styled.p`
  color: #555;
  margin-bottom: 5px;
`;

const ContactLink = styled.a`
  font-weight: bold;
  color: black;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const ContactForm = () => {
  return (
    <>
     <Container>
      <FormWrapper>
        <Subtitle>Contact us</Subtitle>
        <Title>Get in touch</Title>
        <Description>We’d love to hear from you. Please fill out this form.</Description>
        
        <form>
          <Label>Your Name</Label>
          <Input type="text" placeholder="Enter your name" />

          <Label>Email</Label>
          <Input type="email" placeholder="Enter your email" />

          <Label>Your Message</Label>
          <TextArea placeholder="Leave us a message..." />

          <Button>Send message</Button>
        </form>
      </FormWrapper>
    </Container>
    <ContactSection>
      <ContactCard>
        <IconWrapper>
          <FaEnvelope />
        </IconWrapper>
        <ContactTitle>Email</ContactTitle>
        <ContactText>Our friendly team is here to help.</ContactText>
        <ContactLink href="mailto:info@extremeskills.com">info@extremeskills.com</ContactLink>
      </ContactCard>

      <ContactCard>
        <IconWrapper>
          <FaMapMarkerAlt />
        </IconWrapper>
        <ContactTitle>Office</ContactTitle>
        <ContactText>Come say hello at our office HQ.</ContactText>
        <ContactLink href="#">1234 Street Name, City, Country</ContactLink>
      </ContactCard>

      <ContactCard>
        <IconWrapper>
          <FaPhone />
        </IconWrapper>
        <ContactTitle>Phone</ContactTitle>
        <ContactText>Mon-Fri from 8am to 5pm.</ContactText>
        <ContactLink href="tel:+1234567890">+123 456 7890</ContactLink>
      </ContactCard>
    </ContactSection>
    <Frequently />
    <Findskill />
    </>
   
    
  );
};

export default ContactForm;

