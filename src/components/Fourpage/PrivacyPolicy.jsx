import React from "react";
import styled from "styled-components";
import { TiTick } from "react-icons/ti";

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
  min-height: 360px;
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
          <Heading>Privacy Policy</Heading>
          <Paragraph>
          At XtremeSkills Marketplace, your privacy is our priority. This Privacy Policy outlines how we collect, use, and safeguard your information while providing our services. By using XtremeSkills Marketplace, you agree to the terms of this policy.
          </Paragraph>
        </Inside>
      </Header>
    <Container>
      <Section>
        <Title>1. Information We Collect</Title>
        <p>We collect the following types of information to provide and improve our services:</p>
        <List>
          <ListItem><Bullet><TiTick /></Bullet><strong >Personal Information:</strong> Name, email, phone number, location, and payment details provided during registration or transactions.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet><strong>Non-Personal Information:</strong> Device type, browser type, IP address, and browsing behavior for analytics.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet><strong>Cookies and Tracking Data:</strong> We use cookies to remember preferences and optimize site functionality.</ListItem>
        </List>
      </Section>

      <Section>
        <Title>2. How We Use Your Information</Title>
        <List>
          <ListItem><Bullet><TiTick /></Bullet> Provide, maintain, and improve our services.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet> Facilitate secure transactions and process payments.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet> Communicate updates, promotions, and notifications.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet> Ensure compliance with legal and regulatory requirements.</ListItem>
        </List>
      </Section>

      <Section>
        <Title>3. Sharing Your Information</Title>
        <p>We do not sell your personal information to third parties. However, we may share it with:</p>
        <List>
          <ListItem><Bullet><TiTick /></Bullet><strong>Service Providers:</strong> To support services like payment processing, analytics, and customer support.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet><strong>Legal Authorities:</strong> When required to comply with legal obligations or protect our platform.</ListItem>
        </List>
      </Section>

      <Section>
        <Title>4. Security of Your Data</Title>
        <p>We take data security seriously and implement appropriate measures to protect your information against unauthorized access, loss, or misuse.</p>
      </Section>

      <Section>
        <Title>5. Your Rights</Title>
        <p>As a user, you have the right to:</p>
        <List>
          <ListItem><Bullet><TiTick /></Bullet> Access, update, or delete your personal information.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet> Opt-out of marketing communications.</ListItem>
          <ListItem><Bullet><TiTick /></Bullet> Request a copy of the data we hold about you.</ListItem>
        </List>
        <p>To exercise your rights, contact us at <Link href="mailto:info@xtremeskills.com">info@xtremeskills.com</Link>.</p>
      </Section>

      <Section>
        <Title>6. Cookies Policy</Title>
        <p>Cookies are small files stored on your device to enhance your user experience. You can manage or disable cookies through your browser settings, but some features of the platform may not function properly without them.</p>
      </Section>

      <Section>
        <Title>7. Changes to This Privacy Policy</Title>
        <p>We may update this policy from time to time. Changes will be effective upon posting, and we will notify you of significant updates.</p>
      </Section>

      <Section>
        <Title>8. Contact Us</Title>
        <p>If you have any questions or concerns about this Privacy Policy, please contact us:</p>
        <List>
          <ListItem><Bullet><TiTick /></Bullet><strong>Email:</strong> <Link href="mailto:info@xtremeskills.com">info@xtremeskills.com</Link></ListItem>
          <ListItem><Bullet><TiTick /></Bullet><strong>Phone:</strong> +123 456 7890</ListItem>
          <ListItem><Bullet><TiTick /></Bullet><strong>Address:</strong> 1234 Street Name, City, Country</ListItem>
        </List>
      </Section>
    </Container>
    </>
  );
};

export default PrivacyPolicy;
