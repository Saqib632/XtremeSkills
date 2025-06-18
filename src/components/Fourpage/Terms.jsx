import React from "react";
import styled from "styled-components";
import { TiTick } from "react-icons/ti";

// Keep all existing styled components unchanged
const Container = styled.div`
  max-width: 100%;
  padding: 4rem 8%;
  background-color: #ffffff;
  font-family: Arial, sans-serif;

  @media (max-width: 768px) {
    padding: 3rem 5%;
  }
`;

const Section = styled.div`
  margin-bottom: 2rem;
  padding: 0 2rem;
  width: 100%;
  gap: 1.25rem;

  p {
    font-weight: 400;
    font-size: 1.25rem;
    line-height: 1.875rem;
    color: black;
  }

  @media (max-width: 480px) {
    padding: 0 1rem;
    gap: 1rem;
  }
`;

const Title = styled.h2`
  font-weight: 600;
  font-size: 2.25rem;
  line-height: 2.75rem;
  letter-spacing: -2%;
  color: #1a237e;

  @media (max-width: 768px) {
    font-size: 1.75rem;
    line-height: 2.25rem;
  }
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`;

const ListItem = styled.div`
  margin-bottom: 0.5rem;
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-weight: 400;
  font-size: 1.25rem;
  line-height: 1.875rem;
  color: #344054;

 strong{
  color: black;
 }

  @media (max-width: 480px) {
    font-size: 1rem;
    line-height: 1.5rem;
  }
`;

const Bullet = styled.span`
  min-width: 1.875rem;
  height: 1.875rem;
  font-weight: 900;
  font-size: 1.25rem;
  background-color: #ff9700;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  flex-shrink: 0;
  margin-right: 10px;

  @media (max-width: 480px) {
    min-width: 1.5rem;
    height: 1.5rem;
    font-size: 1rem;
  }
`;

const Link = styled.a`
  color: #0000ff;
  text-decoration: none;
  word-break: break-all;

  &:hover {
    text-decoration: underline;
  }
`;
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
const PrivacyPolicy = () => {
  return (
    <>
      <Header>
        <Inside>
          <Heading>Terms & Conditions</Heading>
          <Paragraph>
          Welcome to XtremeSkills Marketplace! These Terms & Conditions ("Terms") govern your use of our platform. By accessing or using our services, you agree to comply with these Terms. Please read them carefully.
          </Paragraph>
        </Inside>
      </Header>
    <Container>
      <Section>
        <Title>1. Definitions</Title>
        <p>We collect the following types of information to provide and improve our services:</p>
        <List>
          <ListItem><Bullet><TiTick /></Bullet><strong>Platform:</strong> Refers to XtremeSkills Marketplace, including our website and mobile application.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet><strong>User:</strong> Refers to anyone using the platform, including service providers and clients.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet><strong>Services:</strong> Refer to the functionalities provided, such as job listings, service bookings, and professional connections.</ListItem>
        </List>
      </Section>

      <Section>
        <Title>2. Eligibility</Title>
        <List>
          <ListItem><Bullet><TiTick /></Bullet>You must be at least 18 years old to use the platform.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet>By creating an account, you confirm that the information provided is accurate and up-to-date.</ListItem>
        </List>
      </Section>

      <Section>
        <Title>3. User Responsibilities</Title>
        <p>When using XtremeSkills Marketplace, you agree to:</p>
        <List>
          <ListItem><Bullet><TiTick /></Bullet>Use the platform solely for its intended purposes.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet>Provide accurate and truthful information during registration or service bookings.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet>Respect other users and refrain from abusive or unlawful behavior.</ListItem>
        </List>
      </Section>

      <Section>
        <Title>4. Prohibited Activities</Title>
        <List>
          <ListItem><Bullet><TiTick /></Bullet>Using the platform for fraudulent or illegal activities.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet>Sharing false, misleading, or harmful content.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet>Attempting to hack or disrupt the platform's functionality.</ListItem>
        </List>
      </Section>

      <Section>
        <Title>5. Payment Terms</Title>
        <List>
          <ListItem><Bullet><TiTick /></Bullet>All payments on XtremeSkills Marketplace are processed securely.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet>By using our platform, you agree to pay for services booked through the platform.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet>Handle disputes as per our dispute resolution policy.</ListItem>
        </List>
      </Section>

      <Section>
        <Title>6. Termination</Title>
        <p>We reserve the right to terminate or suspend your account if you violate these Terms.</p>
      </Section>

      <Section>
        <Title>7. Liability Limitation</Title>
        <p>We are not liable for:</p>
        <List>
          <ListItem><Bullet><TiTick /></Bullet>Losses resulting from interactions between users.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet>Delays or disruptions caused by external factors.</ListItem>
        </List>
      </Section>

      <Section>
        <Title>8. Contact Us</Title>
        <p>If you have any questions about these Terms, contact us at:</p>
        <List>
          <ListItem><Bullet><TiTick /></Bullet><strong>Email:</strong> <Link href="mailto:info@xtremeskills.com">info@xtremeskills.com</Link></ListItem>
          <ListItem><Bullet><TiTick /></Bullet><strong>Phone:</strong> +1234567890</ListItem>
          <ListItem><Bullet><TiTick /></Bullet><strong>Address:</strong> 1234 Street Name, City, Country</ListItem>
        </List>
      </Section>
    </Container>
    </>
  );
};

export default PrivacyPolicy;
