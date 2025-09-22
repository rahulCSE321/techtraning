'use client';
import React from 'react';
import styled from 'styled-components';
import 'bootstrap/dist/css/bootstrap.min.css';
import Image from 'next/image';
import Link from 'next/link';
import { useModal } from '../contexts/ModalContext';
import CourseInquiryModal from './CourseInquiryModal';

const Career = () => {
  const { showModal, hideModal } = useModal();
  const handleButtonClick = () => {
    showModal(<CourseInquiryModal />);
  };
  return (
    <BannerContainer className="container">
      <div className="row align-items-start">
        {/* Text Content Column */}
        <div className="col-lg-6 col-md-12 order-lg-1 order-2">
          <ContentWrapper className="px-4 py-5">
            <SectionBadge>Excellence in Education</SectionBadge>
            <MainHeading className="mb-4">
              Why Choose T3 for Your Software Development Industrial Training?
            </MainHeading>
            
            <FeaturesList>
              <FeatureItem>
                <FeatureNumber>01</FeatureNumber>
                <FeatureContent>
                  <FeatureTitle>Industry-Ready Curriculum</FeatureTitle>
                  <FeatureText>Aligned with current market demands and future trends.</FeatureText>
                </FeatureContent>
              </FeatureItem>
              
              <FeatureItem>   
                <FeatureNumber>02</FeatureNumber>
                <FeatureContent>
                  <FeatureTitle>Live Projects</FeatureTitle>
                  <FeatureText>Build real software that solves real problems.</FeatureText>
                </FeatureContent>
              </FeatureItem>    
              
              <FeatureItem>
                <FeatureNumber>03</FeatureNumber>
                <FeatureContent>
                  <FeatureTitle>Mentorship from Experts</FeatureTitle>
                  <FeatureText>Get direct guidance from industry veterans.</FeatureText>
                </FeatureContent>
              </FeatureItem>
              
              <FeatureItem>
                <FeatureNumber>04</FeatureNumber>
                <FeatureContent>
                  <FeatureTitle>Soft Skills Development</FeatureTitle>
                  <FeatureText>Master teamwork, communication, and project management.</FeatureText>
                </FeatureContent>
              </FeatureItem>
              
              <FeatureItem>
                <FeatureNumber>05</FeatureNumber>
                <FeatureContent>
                  <FeatureTitle>Job Placement Support</FeatureTitle>
                  <FeatureText>Get comprehensive support for interviews and career opportunities.</FeatureText>
                </FeatureContent>
              </FeatureItem>
            </FeaturesList>
           
           
            {/* <ConclusionText>
              At T3, we don't just train you to write code. We <strong>Train, Transform, and Triumph</strong> empowering you to become a future-ready software developer who can thrive in the digital age.
            </ConclusionText> */}

            {/* <ConnectButton className="btn" onClick={handleButtonClick}>
              <span>START YOUR JOURNEY</span>
              <ButtonIcon>→</ButtonIcon>
            </ConnectButton> */}
          </ContentWrapper>
        </div>

        {/* Image Column */}
        <div className="col-lg-6 col-md-12 order-lg-2 order-1">
          <ImageWrapper>
            <Image
              src="/girllboookk.webp"
              alt="Industrial Training"
              className="img-fluid"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
                borderRadius: '16px'
              }}
              priority
              height={800}
              width={550}
            />
          </ImageWrapper>
        </div>
      </div>

      {/* Who Should Join Section - Full Width */}
      <div className="row justify-content-center">
        <div className="col-lg-10 col-md-12">
          <JoinSection onClick={handleButtonClick}>
            <JoinTitle>Who Should Join?</JoinTitle>
            <TargetGrid>
              <TargetCard>
                <TargetIcon>🎓</TargetIcon>
                <TargetTitle>Students</TargetTitle>
                <TargetDescription>Seeking real-world experience</TargetDescription>
              </TargetCard>
              <TargetCard>
                <TargetIcon>👨‍🎓</TargetIcon>
                <TargetTitle>Graduates</TargetTitle>
                <TargetDescription>Looking to enhance employability</TargetDescription>
              </TargetCard>
              <TargetCard>
                <TargetIcon>💼</TargetIcon>
                <TargetTitle>Professionals</TargetTitle>
                <TargetDescription>Aiming to switch careers or upskill</TargetDescription>
              </TargetCard>
            </TargetGrid>
            <ConclusionText>
              At T3, we don't just train you to write code. We <strong>Train, Transform, and Triumph</strong> empowering you to become a future-ready software developer who can thrive in the digital age.
            </ConclusionText>
            <JourneyButton className="btn" onClick={handleButtonClick}>
              <span>START YOUR JOURNEY</span>
              <ButtonIcon>→</ButtonIcon>
            </JourneyButton>
          </JoinSection>
        </div>
      </div>
    </BannerContainer>
  );
};

// Styled Components
const BannerContainer = styled.div`
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  padding: 6rem 0;

  @media (max-width: 992px) {
    padding: 4rem 0;
  }
`;

const ContentWrapper = styled.div`
  max-width: 650px;
  margin: 0 auto;
  padding: 2rem;
`;

const ImageWrapper = styled.div`
  height: 100%;
  min-height: 600px;
  position: relative;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  overflow: hidden;
  padding: 2rem;
  padding-top: 1rem;

  @media (max-width: 992px) {
    min-height: 400px;
    margin-bottom: 2rem;
    justify-content: center;
    align-items: center;
  }
`;

const SectionBadge = styled.div`
  display: inline-block;
  background: linear-gradient(135deg, rgba(242, 64, 128, 0.1), rgba(48, 26, 82, 0.1));
  color: #F24080;
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 1rem;
`;

const MainHeading = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1.3;
  background: linear-gradient(135deg, #301a52, #F24080);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 2.5rem;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const FeaturesList = styled.div`
  margin-bottom: 3rem;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  margin-bottom: 1.5rem;
  padding: 1.5rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(48, 26, 82, 0.08);
  border-left: 4px solid #F24080;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(48, 26, 82, 0.15);
  }
`;

const FeatureNumber = styled.div`
  background: linear-gradient(135deg, #F24080, #301a52);
  color: white;
  font-size: 1rem;
  font-weight: 700;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 1rem;
  flex-shrink: 0;
`;

const FeatureContent = styled.div`
  flex: 1;
`;

const FeatureTitle = styled.h4`
  color: #301a52;
  font-size: 1.1rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const FeatureText = styled.p`
  margin: 0;
  color: #5a6175;
  line-height: 1.6;
  font-size: 0.95rem;
`;

const JoinSection = styled.div`
  margin-bottom: 3rem;
  cursor: pointer;
  padding: 2rem;
  border-radius: 16px;
  transition: all 0.3s ease;
  background: linear-gradient(135deg, rgba(48, 26, 82, 0.02), rgba(242, 64, 128, 0.02));
  border: 2px solid transparent;

  &:hover {
    background: linear-gradient(135deg, rgba(48, 26, 82, 0.05), rgba(242, 64, 128, 0.05));
    border-color: rgba(242, 64, 128, 0.2);
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(242, 64, 128, 0.1);
  }
`;

const JoinTitle = styled.h3`
  color: #301a52;
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  text-align: center;
`;

const SubHeading = styled.h3`
  color: #301a52;
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 1rem;
  text-align: center;
`;

const JoinDescription = styled.p`
  color: #5a6175;
  line-height: 1.6;
  margin-bottom: 2rem;
  text-align: center;
  font-size: 1.05rem;
`;

const TargetGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(180px, 200px));
  gap: 1.5rem;
  margin-bottom: 2rem;
  justify-content: center;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    max-width: 300px;
    margin: 0 auto 2rem auto;
  }
`;

const TargetCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(48, 26, 82, 0.08);
  transition: all 0.3s ease;
  border: 2px solid transparent;

  &:hover {
    transform: translateY(-3px);
    border-color: #F24080;
    box-shadow: 0 8px 25px rgba(242, 64, 128, 0.15);
  }
`;

const TargetIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 0.5rem;
`;

const TargetTitle = styled.h4`
  color: #301a52;
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const TargetDescription = styled.p`
  color: #5a6175;
  font-size: 0.85rem;
  margin: 0;
  line-height: 1.4;
`;

const ConclusionText = styled.p`
  color: #301a52;
  font-weight: 500;
  line-height: 1.8;
  margin-bottom: 2.5rem;
  padding: 2rem;
  background: linear-gradient(135deg, rgba(48, 26, 82, 0.05), rgba(242, 64, 128, 0.05));
  border-left: 4px solid #f24080;
  border-radius: 0 12px 12px 0;
  font-size: 1.05rem;
  text-align: center;

  strong {
    color: #F24080;
    font-weight: 700;
  }
`;

const ConnectButton = styled.button`
  background: linear-gradient(135deg, #f24080 0%, #301a52 100%);
  color: white;
  padding: 1.2rem 2.5rem;
  font-size: 0.9rem;
  font-weight: 700;
  border: none;
  border-radius: 12px;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 6px 20px rgba(242, 64, 128, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin: 0 auto;

  &:hover { 
    background: linear-gradient(135deg, #301a52 0%, #f24080 100%);
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(242, 64, 128, 0.4);
    color: white;
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 1rem;
  }
`;

const JourneyButton = styled.button`
  background: linear-gradient(135deg, #f24080 0%, #301a52 100%);
  color: white;
  padding: 1rem 2rem;
  font-size: 0.9rem;
  font-weight: 700;
  border: none;
  border-radius: 12px;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 6px 20px rgba(242, 64, 128, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin: 2rem auto 0 auto;
  cursor: pointer;

  &:hover { 
    background: linear-gradient(135deg, #301a52 0%, #f24080 100%);
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(242, 64, 128, 0.4);
    color: white;
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 1rem;
  }
`;

const ButtonIcon = styled.span`
  font-size: 1.2rem;
  transition: transform 0.3s ease;

  ${ConnectButton}:hover &,
  ${JourneyButton}:hover & {
    transform: translateX(3px);
  }
`;

export default Career;