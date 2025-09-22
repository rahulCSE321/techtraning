'use client';
import React from 'react';
import styled from 'styled-components';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Satyam Sharma, Delhi",
      role: "Node.js Developer",
      rating: "★★★★★",
      title: "Mastered Backend Development!",
      content: "The Node.js training at The Tech Training – T3 was exceptional. We built real-world REST APIs, worked with Express.js, and learned authentication with JWT. The hands-on project implementing a full e-commerce backend helped me land my current developer role.",
      image: "/satyam.jpg"
    },
    {
      id: 2,
      name: "Ritu Raj, Noida",
      role: "Flutter Developer",
      rating: "★★★★★",
      title: "From Zero to Flutter Pro!",
      content: "The Flutter course gave me complete mobile development skills. We built cross-platform apps with Firebase integration, state management using Provider, and complex UI animations. I published my first app on Play Store within a month of completing the course!",
      image: "/rituraj.jpg"
    },
    {
      id: 3,
      name: "Karan, Noida",
      role: "React.js Developer",
      rating: "★★★★★",
      title: "Frontend Transformation!",
      content: "The React.js industrial training covered everything from hooks to Redux Toolkit. Building a complete dashboard with authentication and API integration gave me the confidence to tackle complex frontend challenges at my current job.",
      image: "/karann.png"
    },
    {
      id: 4,
      name: "Anand Ranjan, Noida",
      role: "Node.js Developer",
      rating: "★★★★☆",
      title: "Full Stack Node.js Mastery!",
      content: "The Python with Django course was incredibly thorough. From Django ORM to REST framework and deployment, every concept was taught with practical examples. My final project was a complete CRM system that became my portfolio centerpiece.",
      image: "/anand.jpg"
    },
    {
      id: 5,
      name: "Prem Gupta, Delhi",
      role: "Java Spring Boot Developer",
      rating: "★★★★★",
      title: "Enterprise Java Made Easy!",
      content: "The Java Backend course with Spring Boot transformed my career. Learning microservices architecture, Spring Security, and Hibernate prepared me perfectly for enterprise application development. I got a 40% salary hike after certification!",
      image: "/prem.jpeg"
    }
  ];

  return (
    <TestimonialSection>
      <div className="container">
        <SectionHeader>
          <SectionSubtitle>Testimonials</SectionSubtitle>
          <SectionTitle>What Students Say</SectionTitle>
          <SectionDescription>
            Real success stories from our graduates who transformed their careers with T3
          </SectionDescription>
        </SectionHeader>

        <TestimonialContainer>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={40}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
            autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop={true}
          className="testimonial-swiper"
            breakpoints={{
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1200: {
                slidesPerView: 3,
                spaceBetween: 40,
              }
            }}
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <TestimonialCard>
                  <QuoteIcon>"</QuoteIcon>
                  <CardHeader>
                    <ProfileSection>
                  <TestimonialImage src={testimonial.image} alt={testimonial.name} />
                      <ProfileInfo>
                        <TestimonialName>{testimonial.name}</TestimonialName>
                        <TestimonialRole>{testimonial.role}</TestimonialRole>
                      </ProfileInfo>
                    </ProfileSection>
                <TestimonialRating>{testimonial.rating}</TestimonialRating>
                  </CardHeader>
                  
                <TestimonialTitle>{testimonial.title}</TestimonialTitle>
                <TestimonialText>{testimonial.content}</TestimonialText>
                  
                  {/* <TechBadge>T3 Graduate</TechBadge> */}
              </TestimonialCard>
            </SwiperSlide>
          ))}
        </Swiper>
        </TestimonialContainer>
      </div>
    </TestimonialSection>
  );
};

// Styled Components
const TestimonialSection = styled.section`
  padding: 6rem 0;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      radial-gradient(circle at 1px 1px, rgba(48, 26, 82, 0.03) 1px, transparent 0);
    background-size: 30px 30px;
    pointer-events: none;
  }

  .swiper-pagination {
    position: relative;
    margin-top: 3rem;
  }

  .swiper-pagination-bullet {
    background: #301a52;
    opacity: 0.3;
    width: 14px;
    height: 14px;
    margin: 0 8px !important;
    transition: all 0.3s ease;
  }

  .swiper-pagination-bullet-active {
    opacity: 1;
    background: linear-gradient(135deg, #f24080, #d9366d);
    transform: scale(1.2);
  }

  .swiper-button-next,
  .swiper-button-prev {
    color: #fff;
    background: linear-gradient(135deg, #f24080, #d9366d);
    width: 55px;
    height: 55px;
    border-radius: 50%;
    box-shadow: 0 4px 20px rgba(242, 64, 128, 0.3);
    transition: all 0.3s ease;
    top: 50%;
    margin-top: -27px;

    &:hover {
      background: linear-gradient(135deg, #d9366d, #f24080);
      transform: scale(1.1);
      box-shadow: 0 6px 25px rgba(242, 64, 128, 0.4);
    }

    &::after {
      font-size: 1.3rem;
      font-weight: bold;
    }
  }

  .swiper-button-prev {
    left: -25px;
  }

  .swiper-button-next {
    right: -25px;
  }

  @media (max-width: 768px) {
    padding: 4rem 0;

    .swiper-button-next,
    .swiper-button-prev {
      display: none;
    }
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 4rem;
  position: relative;
  z-index: 1;
  
  @media (max-width: 768px) {
    margin-bottom: 3rem;
  }
`;

const SectionSubtitle = styled.p`
  font-size: 1.1rem;
  color: #f24080;
  margin-bottom: 0.5rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const SectionTitle = styled.h2`
  font-size: 2.8rem;
  font-weight: 700;
  color: #301a52;
  margin-bottom: 1rem;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const SectionDescription = styled.p`
  font-size: 1.1rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const TestimonialContainer = styled.div`
  position: relative;
  z-index: 1;
`;

const TestimonialCard = styled.div`
  background: white;
  padding: 2.5rem 2rem 2rem;
  border-radius: 20px;
  box-shadow: 0 8px 30px rgba(48, 26, 82, 0.1);
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.4s ease;
  border: 1px solid rgba(48, 26, 82, 0.05);

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 40px rgba(48, 26, 82, 0.15);
  }
 
  @media (max-width: 768px) {
    padding: 2rem 1.5rem 1.5rem;
  }
`;

const QuoteIcon = styled.div`
  position: absolute;
  top: -10px;
  right: 2rem;
  font-size: 4rem;
  color: #f24080;
  opacity: 0.2;
  font-family: Georgia, serif;
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
`;

const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const TestimonialImage = styled.img`
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 50%;
  border: 3px solid rgba(242, 64, 128, 0.2);
  transition: all 0.3s ease;
  
  ${TestimonialCard}:hover & {
    border-color: #f24080;
    transform: scale(1.05);
  }
`;

const ProfileInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const TestimonialName = styled.h4`
  font-size: 1rem;
  font-weight: 700;
  color: #301a52;
  margin: 0 0 0.2rem 0;
`;

const TestimonialRole = styled.span`
  font-size: 0.85rem;
  color: #888;
  font-weight: 500;
`;

const TestimonialRating = styled.div`
  color: #fcc101;
  font-size: 1.1rem;
  white-space: nowrap;
`;

const TestimonialTitle = styled.h3`
  font-size: 1.3rem;
  color: #301a52;
  margin-bottom: 1rem;
  font-weight: 700;
  line-height: 1.3;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const TestimonialText = styled.p`
  font-size: 0.95rem;
  line-height: 1.7;
  color: #555;
  margin-bottom: 1.5rem;
  flex-grow: 1;

  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

const TechBadge = styled.div`
  background: linear-gradient(135deg, #f24080, #d9366d);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  align-self: flex-start;
  margin-top: auto;
`;

export default Testimonials;