'use client';
import React, { useState } from 'react';
import styled from 'styled-components';
import 'bootstrap/dist/css/bootstrap.min.css';
import Image from 'next/image';

const T3 = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const features = [
    {
      label: 'Train',
      text: "We go beyond classroom theory and focus on practical, hands on experience. You'll work on live projects and build real applications using the latest technologies like React, Node.js, Python, Java, and more. With our structured curriculum and experienced mentors, you'll learn how to write clean, efficient, and industry standard code."
    },
    {
      label: 'Transform', 
      text: "Our training isn't just about learning new frameworks it's about transforming you into a confident software developer. You'll learn to solve complex problems, work collaboratively in teams, and think like a professional engineer. Whether you're interested in web development, mobile app creation, or cloud-based applications, our program covers it all."
    },
    {
      label: 'Triumph',
      text: "We prepare you to triumph in the competitive software industry. By the end of your training, you'll have a strong portfolio of projects, a professional network, and certifications that will make you stand out to employers. Our alumni have gone on to work with top tech companies and startups around the world."
    }
  ];

  return (
    <BannerContainer className="container-fluid">
      <div className="row g-0 align-items-center">
        {/* Text Content Column - Left-aligned */}
        <div className="col-lg-6 col-12">
          <BannerContent className="d-flex flex-column justify-content-center">
            <StartNow className="mb-3">Start Now!</StartNow>
            <MainHeading className="mb-4">Industrial Training Programs with T3: Train, Transform, Triumph</MainHeading>
            <Description className="mb-4">
            At T3, we believe that software development is more than just writing code it’s about solving problems and building the future. Our Industrial Training Programs with T3: Train, Transform, Triumph are specially designed for aspiring software developers who want to turn their passion for technology into real-world skills.

            </Description>
            
            <FeatureSection>
              {features.map((feature, index) => (
                <FeatureItem 
                  key={index} 
                  $isOpen={openIndex === index}
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <FeatureHeader>
                    <FeatureLabel>{feature.label}:</FeatureLabel>
                    <ToggleButton $isOpen={openIndex === index}>
                      {openIndex === index ? '−' : '+'}
                    </ToggleButton>
                  </FeatureHeader>
                  <FeatureText $isOpen={openIndex === index}>
                    {feature.text}
                  </FeatureText>
                </FeatureItem>
              ))}
            </FeatureSection>
          </BannerContent>
        </div>

        {/* Image Column */}
        <div className="col-lg-6 col-12">
          <ImageContainer className="h-100">
            <Image
              src="/girlstudenttttttt.webp"
              alt="T3 Training"
              className="img-fluid"
              style={{
                width: '100%',
                height: 'auto',
                maxWidth: '400px',
                borderRadius: '15px',
              }}
              priority
              width={320}
              height={320}
            />
          </ImageContainer>
        </div>
      </div>
    </BannerContainer>
  );
};

// Styled Components
const BannerContainer = styled.div`
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  position: relative;
  overflow: hidden;
  padding: 4rem 2rem;
  
  @media (max-width: 768px) {
    padding: 2rem 1rem;
  }
`;

const BannerContent = styled.div`
  padding: 2rem 1.5rem;
  
  @media (max-width: 768px) {
    padding: 1.5rem 1rem;
  }
`;

const ImageContainer = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 1rem;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #fde4d8, #fce3ec);
    border-radius: 58% 42% 43% 57% / 46% 55% 45% 54%;
    z-index: 0;
    opacity: 0.7;
    animation: blob-animate 15s ease-in-out infinite;
    transition: all 0.5s ease;
  }

  &:hover::before {
    transform: translate(-50%, -50%) scale(1.05);
    opacity: 0.9;
  }
  
  @media (max-width: 992px) {
    padding: 1rem;
  }
  
  @media (max-width: 768px) {
    padding: 0.5rem;
  }

  .img-fluid {
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    position: relative;
    z-index: 1;
    transition: transform 0.3s ease;
  }

  &:hover .img-fluid {
    transform: scale(1.03);
  }

  @keyframes blob-animate {
    0% {
      border-radius: 58% 42% 43% 57% / 46% 55% 45% 54%;
    }
    50% {
      border-radius: 33% 67% 70% 30% / 57% 40% 60% 43%;
    }
    100% {
      border-radius: 58% 42% 43% 57% / 46% 55% 45% 54%;
    }
  }
`;

const StartNow = styled.div`
  display: inline-block;
  background-color: rgba(242, 64, 128, 0.1);
  color: #F24080;
  font-size: 0.9rem;
  font-weight: 700;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 1rem;
  
  @media (max-width: 768px) {
    font-size: 0.85rem;
  }
`;

const MainHeading = styled.h2`
  font-size: 2.8rem;
  font-weight: 800;
  color: #301a52;
  line-height: 1.3;
  background: linear-gradient(90deg, #4a0e89, #ac2063);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1.5rem;
  
  @media (max-width: 992px) {
    font-size: 2.2rem;
  }
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Description = styled.p`
  font-size: 1.15rem;
  line-height: 1.8;
  color: #484f61;
  max-width: 600px;
  border-left: 3px solid #f24080;
  padding-left: 1.5rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    font-size: 1.05rem;
  }

  a {
    color: #F24080;
    font-weight: 700;
    text-decoration: none;
    background-image: linear-gradient(to top, rgba(242, 64, 128, 0.2) 50%, transparent 50%);
    background-size: 100% 200%;
    background-position: 0 0;
    transition: background-position 0.3s ease;
    
    &:hover {
      background-position: 0 100%;
    }
  }
`;

const FeatureSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const FeatureItem = styled.div`
  background: transparent;
  padding: 1.5rem 0.5rem;
  border-bottom: 1px solid #e9e9e9;
  transition: all 0.3s ease;
  cursor: pointer;

  &:first-child {
    border-top: 1px solid #e9e9e9;
  }
`;

const FeatureHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const FeatureLabel = styled.span`
  color: #301a52;
  font-weight: 700;
  font-size: 1.2rem;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const ToggleButton = styled.button`
  background: transparent;
  color: ${({ $isOpen }) => ($isOpen ? '#301a52' : '#F24080')};
  border: none;
  width: 30px;
  height: 30px;
  font-size: 2rem;
  line-height: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  font-weight: 300;
  padding: 0;

  &:hover {
    transform: scale(1.1);
  }
`;

const FeatureText = styled.p`
  color: #5a6175;
  line-height: 1.6;
  margin: 0;
  font-size: 0.95rem;
  overflow: hidden;
  transition: max-height 0.5s ease-in-out, opacity 0.5s ease-in-out, margin-top 0.5s ease-in-out;
  max-height: ${({ $isOpen }) => ($isOpen ? '500px' : '0')};
  opacity: ${({ $isOpen }) => ($isOpen ? '1' : '0')};
  margin-top: ${({ $isOpen }) => ($isOpen ? '1rem' : '0')};
  padding-right: 30px;
`;

export default T3;