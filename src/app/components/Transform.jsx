'use client';

import React from 'react';
import styled from 'styled-components';
import 'bootstrap/dist/css/bootstrap.min.css';
import Link from 'next/link';
import { useModal } from '../contexts/ModalContext';
import CourseInquiryModal from './CourseInquiryModal';

const Transform = () => {
  const { showModal, hideModal } = useModal();
  
  const handleButtonClick = () => {
    showModal(<CourseInquiryModal />);
  };
  
  return (
    <BannerWrapper>
      <BackgroundPattern />
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <ContentContainer>
              <MainHeading>6-Month Industrial Training to Fast-Track Your Career</MainHeading>
              <SubHeading>Join the Best Industrial Training Program in Noida with 100% Job Assistance.</SubHeading>
              
              <DescriptionCard>
                <DescriptionText>
                  Our 6-month Industrial Training program is well-planned to develop both theoretical knowledge and practical exposure. This program is best for students as well as working professionals wanting to enhance their skills further. On completion, participants are awarded a certificate and receive 100% job assistance.
                </DescriptionText>
              </DescriptionCard>
              
              <FeatureHighlights>
                <FeatureItem>
                  <FeatureIcon>📚</FeatureIcon>
                  <FeatureText>Practical Knowledge</FeatureText>
                </FeatureItem>
                <FeatureItem>
                  <FeatureIcon>🎓</FeatureIcon>
                  <FeatureText>Certificate Upon Completion</FeatureText>
                </FeatureItem>
                <FeatureItem>
                  <FeatureIcon>💼</FeatureIcon>
                  <FeatureText>100% Job Assistance</FeatureText>
                </FeatureItem>
              </FeatureHighlights>

              <ButtonContainer>
            <ApplyButton className="btn" onClick={handleButtonClick}>
              Apply Now
            </ApplyButton>
              </ButtonContainer>
            </ContentContainer>
          </div>
        </div>
      </div>
    </BannerWrapper>
  );
};

// Styled Components
const BannerWrapper = styled.section`
  background: linear-gradient(135deg, #301a52 0%, #4a287c 50%, #301a52 100%);
  color: white;
  padding: 6rem 2rem;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  @media (max-width: 768px) {
    padding: 4rem 1rem;
  }
`;

const BackgroundPattern = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(circle at 25% 25%, rgba(252, 193, 1, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 75% 75%, rgba(242, 64, 128, 0.1) 0%, transparent 50%);
  pointer-events: none;
`;

const ContentContainer = styled.div`
  position: relative;
  z-index: 1;
  max-width: 900px;
  margin: 0 auto;
`;

const MainHeading = styled.h2`
  font-size: 3.2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  line-height: 1.2;
  background: linear-gradient(135deg, #ffffff 0%, #fcc101 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const SubHeading = styled.p`
  font-size: 1.4rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2.5rem;
  font-weight: 500;
  line-height: 1.5;

  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const DescriptionCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2.5rem 2rem;
  margin-bottom: 3rem;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-5px);
  }
  
  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }
`;

const DescriptionText = styled.p`
  font-size: 1.1rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.95);
  margin: 0;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const FeatureHighlights = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    gap: 1.5rem;
  }
`;

const FeatureItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 1.5rem 1rem;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  min-width: 160px;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-5px);
  }
  
  @media (max-width: 768px) {
    min-width: 140px;
    padding: 1rem 0.5rem;
  }
`;

const FeatureIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 0.8rem;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const FeatureText = styled.span`
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.3;
  
  @media (max-width: 768px) {
    font-size: 0.8rem;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`;

const ApplyButton = styled.button`
  background: linear-gradient(135deg, #f24080 0%, #d9366d 100%);
  color: white;
  padding: 1.2rem 2.5rem;
  font-size: 1rem;
  font-weight: 700;
  border: none;
  border-radius: 8px;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 20px rgba(242, 64, 128, 0.4);
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: left 0.5s;
  }
  
  &:hover {
    background: linear-gradient(135deg, #d9366d 0%, #f24080 100%);
    transform: translateY(-2px);
    box-shadow: 0 6px 25px rgba(242, 64, 128, 0.5);
    
    &::before {
      left: 100%;
    }
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 1rem 2rem;
  }
`;

export default Transform;
