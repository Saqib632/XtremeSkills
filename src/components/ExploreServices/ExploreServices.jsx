import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import styled from "styled-components";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { Link } from 'react-router-dom';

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

const ExploreServices = () => {
  return (
    <Main>
      <Container>
        <Header>
          <HeadingSection>
            <h2>Explore Our Service<span className="dot">.</span></h2>
          </HeadingSection>
          <Description>
            We offer a diverse range of professional services to meet every need. Whether you're looking for skilled tradespeople for home repairs, creative professionals, or specialized services, you'll find everything you need right here. From plumbing and electrical services to carpentry, painting, and cleaning, our platform connects you with the best professionals to get the job done.
          </Description>
        </Header>

        <CarouselWrapper>
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            navigation={{
              nextEl: ".next-btn",
              prevEl: ".prev-btn",
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            loop={true}
          >
            {services.map((service, index) => (
              <SwiperSlide key={index}>
                <Card>
                  <img src={service.image} alt={service.title} />
                  <div className="card-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>

          <NavigationButton className="prev-btn" aria-label="Previous">
            <FaArrowLeft />
          </NavigationButton>
          <NavigationButton className="next-btn" aria-label="Next">
            <FaArrowRight />
          </NavigationButton>
        </CarouselWrapper>

      
        <ViewAllButton>
  <Link to="/service">
    View all <FaArrowRight />
  </Link>
</ViewAllButton>
        
      </Container>
    </Main>
  );
};

const Main = styled.section`
  width: 100%;
  padding: 64px 0;
  background: #fff;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;

  @media (max-width: 1200px) {
    max-width: 100%;
  }
`;

const Header = styled.div`
  display: flex;
  gap: 32px;
  margin-bottom: 48px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 24px;
  }
`;

const HeadingSection = styled.div`
  flex: 1;
  h2 {
    font-family: "Bricolage Grotesque", sans-serif;
    font-size: 62px;
    font-weight: 800;
    line-height: 1.2;
    margin: 0;

    .dot {
      color: #ff9700;
    }

    @media (max-width: 1024px) {
      font-size: 48px;
    }

    @media (max-width: 768px) {
      font-size: 36px;
    }

    @media (max-width: 480px) {
      font-size: 28px;
    }
  }
`;

const Description = styled.p`
  flex: 2;
  font-size: 24px;
  line-height: 1.5;
  color: #344054;
  margin: 0;

  @media (max-width: 1024px) {
    font-size: 20px;
  }

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

const CarouselWrapper = styled.div`
  position: relative;
  margin: 40px 0;

  .swiper {
    padding: 10px;
    margin: -10px;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  height: 100%;

  img {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }

  .card-content {
    padding: 20px;
    background-color: #F2F4F7;

    h3 {
      font-size: 28px;
      font-weight: 600;
      margin: 0 0 16px 0;

      @media (max-width: 768px) {
        font-size: 24px;
      }
    }

    p {
      font-size: 16px;
      line-height: 1.5;
      margin: 0;
      color: #344054;
    }
  }
`;

const NavigationButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: white;
  border: none;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s ease;

  &.prev-btn {
    left: -22px;
  }

  &.next-btn {
    right: -22px;
  }

  &:hover {
    background: #f0f0f0;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: 768px) {
    width: 35px;
    height: 35px;
    
    &.prev-btn {
      left: 0;
    }

    &.next-btn {
      right: 0;
    }
  }
`;

const ViewAllButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 40px auto 0;
  padding: 16px 32px;
  background-color: #1a237e;
  color: white;
  border: none;
  border-radius: 40px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;

  a {
    display: flex;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    color: inherit;
  }

  &:hover {
    background-color: #ff9700;
    color: black;
  }

  @media (max-width: 768px) {
    padding: 12px 24px;
    font-size: 16px;
  }
`;

export default ExploreServices;
