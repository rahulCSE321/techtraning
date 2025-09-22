'use client';

import React from 'react';
import styled from 'styled-components';
import Image from 'next/image';
import 'bootstrap/dist/css/bootstrap.min.css';

const Special = () => {
    const specialties = [
        {
            title: "Industry-Expert Trainers",
            description: "Learn from people with real-world experience.",
            icon: "👨‍🏫"
        },
        {
            title: "Practical Learning",
            description: "Work on real projects and tasks.",
            icon: "💻"
        },
        {
            title: "Job Support",
            description: "Get help with resumes, interviews, and job placements.",
            icon: "💼"
        },
        {
            title: "Courses",
            description: "Learn backend, frontend, app development, and much more.",
            icon: "📚"
        },
        {
            title: "Community",
            description: "Meet and grow with others like you and industry experts.",
            icon: "🤝"
        }
    ];

    return (
        <Section>
            <div className="container">
                <div className="row align-items-center g-5">
                    <div className="col-lg-6 text-center">
                        <ImageWrapper>
                            <StyledImage
                                src="/career.webp"
                                alt="Career Training"
                                width={500}
                                height={500}
                                priority
                            />
                            <ImageOverlay>
                                <OverlayText>Career Training</OverlayText>
                            </ImageOverlay>
                        </ImageWrapper>
                    </div>
                    <div className="col-lg-6">
                        <ContentWrapper>
                            <SectionHeader>
                                <SectionTitle>What Makes Us <HighlightText>Special?</HighlightText></SectionTitle>
                            </SectionHeader>

                            <SpecialtiesList>
                                {specialties.map((specialty, index) => (
                                    <SpecialtyCard key={index}>
                                        <SpecialtyIcon>{specialty.icon}</SpecialtyIcon>
                                        <SpecialtyContent>
                                            <SpecialtyTitle>{specialty.title}:</SpecialtyTitle>
                                            <SpecialtyDescription>{specialty.description}</SpecialtyDescription>
                                        </SpecialtyContent>
                                    </SpecialtyCard>
                                ))}
                            </SpecialtiesList>
                        </ContentWrapper>
                    </div>
                </div>
            </div>
        </Section>
    );
};

// Styled Components
const Section = styled.section`
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  padding: 6rem 2rem;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      radial-gradient(circle at 1px 1px, rgba(242, 64, 128, 0.03) 1px, transparent 0);
    background-size: 30px 30px;
    pointer-events: none;
  }
  
  @media (max-width: 992px) {
    padding: 4rem 1rem;
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  max-width: 450px;
  margin: 0 auto;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(48, 26, 82, 0.15);
  transition: all 0.4s ease;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 60px rgba(48, 26, 82, 0.2);
  }
`;

const StyledImage = styled(Image)`
  width: 100%;
  height: auto;
  border-radius: 20px;
  transition: transform 0.4s ease;
  
  ${ImageWrapper}:hover & {
    transform: scale(1.05);
  }
`;

const ImageOverlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(48, 26, 82, 0.8), transparent);
  padding: 2rem;
  transform: translateY(100%);
  transition: transform 0.4s ease;
  
  ${ImageWrapper}:hover & {
    transform: translateY(0);
  }
`;

const OverlayText = styled.h3`
  color: white;
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  text-align: center;
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
`;

const SectionHeader = styled.div`
  margin-bottom: 2.5rem;
  position: relative;

  &::after {
    content: 'T3';
    position: absolute;
    font-size: 6rem;
    color: rgba(242, 64, 128, 0.05);
    top: -2rem;
    left: 0;
    z-index: -1;
    font-weight: 800;
    line-height: 1;
  }

  @media (max-width: 768px) {
    &::after {
      font-size: 4rem;
      top: -1.5rem;
    }
  }
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: #301a52;
  line-height: 1.2;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const HighlightText = styled.span`
  color: #fcc101;
  position: relative;
`;

const SpecialtiesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const SpecialtyCard = styled.div`
  background: white;
  padding: 1.8rem 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(48, 26, 82, 0.08);
  border-left: 4px solid #f24080;
  transition: all 0.3s ease;
  display: flex;
  align-items: flex-start;
  gap: 1.2rem;
  
  &:hover {
    transform: translateX(10px);
    box-shadow: 0 8px 30px rgba(48, 26, 82, 0.12);
    border-left-color: #fcc101;
  }
  
  @media (max-width: 768px) {
    padding: 1.5rem 1.5rem;
    gap: 1rem;
  }
`;

const SpecialtyIcon = styled.div`
  font-size: 2rem;
  flex-shrink: 0;
  margin-top: 0.2rem;
  transition: transform 0.3s ease;
  
  ${SpecialtyCard}:hover & {
    transform: scale(1.2);
  }
  
  @media (max-width: 768px) {
    font-size: 1.8rem;
  }
`;

const SpecialtyContent = styled.div`
  flex: 1;
`;

const SpecialtyTitle = styled.span`
  color: #301a52;
      font-weight: 700;
  font-size: 1.1rem;
  display: inline;
  
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

const SpecialtyDescription = styled.span`
  color: #666;
  font-size: 1rem;
  line-height: 1.6;
  margin-left: 0.3rem;
  
  @media (max-width: 768px) {
    font-size: 0.95rem;
  }
`;

export default Special;
