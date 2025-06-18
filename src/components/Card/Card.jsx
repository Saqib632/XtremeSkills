import React, { useState, useEffect } from 'react';
import styled from "styled-components";
import { IoStar, IoStarHalf } from "react-icons/io5";

const MainStyle = styled.div`
  height: 750px;
  width: 100%;
  background-color: #40499e;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;

  @media (max-width: 1280px) {
    height: auto;
    min-height: 750px;
  }
`

const Content = styled.div`
  height: 570px;
  width: 1280px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;

  @media (max-width: 1280px) {
    width: 100%;
    height: auto;
  }
`

const Insidecontent = styled.div`
  width: 1216px;
  height: 540px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;

  @media (max-width: 1280px) {
    width: 100%;
    height: auto;
    padding: 0 20px;
    box-sizing: border-box;
  }
`

const SliderContainer = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`

const SliderContent = styled.div`
  display: flex;
  transition: transform 0.5s ease-in-out;
  transform: translateX(-${props => props.currentSlide * 100}%);
`

const Slide = styled.div`
  min-width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`

const Image = styled.div`
  width: 200.02px;
  height: 55px;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`

const Heading = styled.div`
  width: 1216px;
  height: 75px;
  font-weight: 700;
  font-size: 60px;
  line-height: 72px;
  letter-spacing: -2%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
  
  .dot {
    color: #ff9700;
  }

  @media (max-width: 1280px) {
    width: 100%;
    font-size: 40px;
    line-height: 48px;
    height: auto;
  }

  @media (max-width: 768px) {
    font-size: 32px;
    line-height: 40px;
  }
`

const Paragraph = styled.div`
  width: 1216px;
  height: 65px;
  font-weight: 500;
  font-size: 24px;
  line-height: 32px;
  letter-spacing: 0%;
  text-align: center;
  color: white;

  @media (max-width: 1280px) {
    width: 100%;
    height: auto;
    font-size: 20px;
    line-height: 28px;
  }

  @media (max-width: 768px) {
    font-size: 18px;
    line-height: 26px;
  }
`

const Reating = styled.div`
  width: 1216px;
  height: 190px;
  gap: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  
  .star {
    width: 150.8px;
    height: 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5.2px;
    color: #ff9700;
  }
  
  .star svg {
    width: 26px;
    height: 26px;
  }

  @media (max-width: 1280px) {
    width: 100%;
    height: auto;
  }
`

const Imageone = styled.div`
  height: 64px;
  width: 55px;
  border-radius: 50%;
  background-color: pink;
  overflow: hidden;
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

const Namesection = styled.div`
  width: 800px;
  height: 100px;
  display: flex;
  flex-direction: column;
  align-items: center;
  
  h1 {
    font-weight: 600;
    font-size: 20px;
    line-height: 30px;
    color: white;
    margin: 0;
    text-align: center;
  }
  
  p {
    color: white;
    margin: 0;
    font-size: 16px;
    text-align: center;
  }

  @media (max-width: 1280px) {
    width: 100%;
    height: auto;
  }
`

const DotsContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 20px;
  flex-wrap: wrap;
  justify-content: center;
  
  .dot {
    font-size: 60px;
    color: white;
    cursor: pointer;
    transition: color 0.3s ease;
    
    &.active {
      color: #ff9700;
    }

    @media (max-width: 768px) {
      font-size: 40px;
    }
  }
`

const testimonialData = [
  {
    id: 1,
    name: "Sarah Klein",
    role: "Homeowner",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 4.5,
    testimonial: "I found a skilled plumber for my home renovation, and the service was top-notch. The platform made the booking process seamless and easy."
  },
  {
    id: 2,
    name: "John Doe",
    role: "Business Owner",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    rating: 5,
    testimonial: "Outstanding platform for finding reliable contractors. Saved me hours of searching and negotiating."
  },
  {
    id: 3,
    name: "Emma Wilson",
    role: "Property Manager",
    image: "https://randomuser.me/api/portraits/women/46.jpg",
    rating: 4.5,
    testimonial: "The quality of service providers on this platform is exceptional. Highly recommended for property maintenance."
  },
  {
    id: 4,
    name: "Michael Chang",
    role: "Restaurant Owner",
    image: "https://randomuser.me/api/portraits/men/47.jpg",
    rating: 5,
    testimonial: "Found an excellent electrician for my restaurant renovation. Quick response and professional service."
  },
  {
    id: 5,
    name: "Lisa Anderson",
    role: "Interior Designer",
    image: "https://randomuser.me/api/portraits/women/48.jpg",
    rating: 4.5,
    testimonial: "Great platform for connecting with skilled professionals. Makes my job as an interior designer much easier."
  }
];

const Card = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonialData.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<IoStar key={`star-${i}`} />);
    }
    if (hasHalfStar) {
      stars.push(<IoStarHalf key="half-star" />);
    }
    return stars;
  };

  return (
    <MainStyle>
      <Content>
        <Insidecontent>
          <Image>
            <img src="/images/logoone.png" alt="logo" />
          </Image>
          <Heading>
            What Our Users Are Saying<span className='dot'>.</span>
          </Heading>
          <SliderContainer>
            <SliderContent currentSlide={currentSlide}>
              {testimonialData.map((item) => (
                <Slide key={item.id}>
                  <Paragraph>{item.testimonial}</Paragraph>
                  <Reating>
                    <Imageone>
                      <img src={item.image} alt={item.name} />
                    </Imageone>
                    <div className="star">
                      {renderStars(item.rating)}
                    </div>
                    <Namesection>
                      <h1>{item.name}</h1>
                      <p>{item.role}</p>
                    </Namesection>
                  </Reating>
                </Slide>
              ))}
            </SliderContent>
          </SliderContainer>
          <DotsContainer>
            {testimonialData.map((_, index) => (
              <span
                key={index}
                className={`dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              >
                •
              </span>
            ))}
          </DotsContainer>
        </Insidecontent>
      </Content>
    </MainStyle>
  );
};

export default Card;
