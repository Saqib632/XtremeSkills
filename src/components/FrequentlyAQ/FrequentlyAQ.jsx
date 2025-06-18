import React, { useState } from "react";
import styled from "styled-components";
import { FaPlus, FaMinus } from "react-icons/fa";

const MainWrapper = styled.main`
  width: 100%;
  max-width: 1512px;
  margin: 0 auto;
  height: 100vh;
  overflow: hidden;

  @media (max-width: 1024px) {
    max-width: 100%;
  }
`;

const FAQContainer = styled.div`
  padding: 40px;
  background: #fff;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;

  @media (max-width: 1024px) {
    padding: 30px;
  }

  @media (max-width: 768px) {
    padding: 20px;
    gap: 15px;
  }
`;

const FAQTitle = styled.h2`
  text-align: center;
  font-weight: 700;
  font-size: 60px;
  line-height: 72px;
  letter-spacing: -2%;
  margin: 0;
  padding: 0 32px;

  @media (max-width: 1024px) {
    font-size: 48px;
    line-height: 58px;
  }

  @media (max-width: 768px) {
    font-size: 32px;
    line-height: 42px;
    padding: 0 20px;
  }

  @media (max-width: 480px) {
    font-size: 28px;
    line-height: 36px;
  }
`;

const QuestionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 952px;
  height: 64px;
  gap: 24px;
  margin: 0 auto;
  flex: 1;
  overflow-y: auto;

  @media (max-width: 1024px) {
    width: 100%;
    max-width: 952px;
  }

  @media (max-width: 768px) {
    gap: 20px;
  }

  @media (max-width: 480px) {
    gap: 16px;
  }
`;

const FAQItem = styled.div`
  border-bottom: 1px solid #ddd;
  padding: 20px 24px;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 15px 20px;
  }

  @media (max-width: 480px) {
    padding: 12px 16px;
  }
`;

const Question = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  font-size: 20px;
  font-weight: 600;
  cursor: pointer;
  background: #fff;
  line-height: 30px;

  @media (max-width: 1024px) {
    font-size: 18px;
    line-height: 28px;
  }

  @media (max-width: 768px) {
    font-size: 16px;
    padding: 12px;
    line-height: 24px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    padding: 10px;
    line-height: 22px;
  }
`;

const Answer = styled.div`
  padding: 15px;
  font-size: 14px;
  color: #333;
  background: #f1f1f1;
  border-top: 1px solid #ddd;

  @media (max-width: 1024px) {
    font-size: 14px;
  }

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 12px;
  }

  @media (max-width: 480px) {
    font-size: 12px;
    padding: 10px;
  }
`;

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How do I find skilled professionals near me?",
      answer: "Easily search for professionals by category, location, or specific needs using our intuitive search bar."
    },
    {
      question: "Is there a cost to create an account?",
      answer: "No, creating an account on XtremeSkills is completely free."
    },
    {
      question: "How can I post a job request?",
      answer: "You can post a job request by logging into your account, navigating to the 'Post a Job' section, and filling out the required details."
    },
    {
      question: "What services can I find on XtremeSkills?",
      answer: "XtremeSkills offers professional services, including plumbing, carpentry, painting ,connecting you with experts for all your needs."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <MainWrapper>
      <FAQContainer>
        <FAQTitle>Frequently Asked Questions</FAQTitle>
        <QuestionsContainer>
          {faqs.map((faq, index) => (
            <FAQItem key={index}>
              <Question onClick={() => toggleFAQ(index)}>
                {faq.question}
                {openIndex === index ? <FaMinus /> : <FaPlus />}
              </Question>
              {openIndex === index && <Answer>{faq.answer}</Answer>}
            </FAQItem>
          ))}
        </QuestionsContainer>
      </FAQContainer>
    </MainWrapper>
  );
};

export default FAQ;
