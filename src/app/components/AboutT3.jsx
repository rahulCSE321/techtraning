'use client';
import React from 'react';
import Head from 'next/head';
import styled from 'styled-components';
import 'bootstrap/dist/css/bootstrap.min.css';
import Image from 'next/image'; 




const AboutT3 = () => {
    const features = [
        "100% JOB ASSISTANCE",
        "WIDE RANGE OF TECH COURSES",
        "INDUSTRY-EXPERT TRAINERS",
        "FLEXIBLE, SELF-PACED LEARNING",
        "INTERACTIVE CONTENT & ASSIGNMENTS",
        "COURSE COMPLETION CERTIFICATES",
        "USER-FRIENDLY WEBSITE INTERFACE"
    ];

    return (
        <>
            <Head>
                <title>About T3 Tech Training | Your Partner in IT & Digital Marketing Training</title>
                <meta 
                    name="description" 
                    content="Learn about T3 Tech Training, your trusted partner for industrial training in software development and digital marketing. Discover our mission, values, and commitment to shaping future IT and digital marketing professionals in Noida."
                />
            </Head>
        <AboutSection>
            <div className="container">
                <div className="row g-5">
                    {/* Left Side - Main Content */}
                    <div className="col-lg-7">
                        <ContentWrapper>
                            <SectionHeader>
                                <SectionSubtitle>About T3</SectionSubtitle>
                                <SectionTitle>Think. Train. <HighlightText>Transform.</HighlightText></SectionTitle>
                        </SectionHeader>

                            <MainDescription>
                                T3 - The Tech Training, an initiative by Scriza Pvt. Ltd., brings opportunities for employment through a 6-month industrial training program. We focus on important tech skills, such as frontend, backend, full-stack development, and advanced digital marketing. Our program includes hands-on learning, a certificate, and 100% job assistance.
                            </MainDescription>

                            <CardsContainer>
                                <MissionCard>
                                    <CardIcon>🎯</CardIcon>
                                    <CardContent>
                                        <CardTitle>Our Mission</CardTitle>
                                        <CardText>T3 wants to help people acquire valuable tech skills and also grow personally so that, in the end, people can succeed not just in a job but in life too.</CardText>
                                    </CardContent>
                            </MissionCard>
                                
                                <VisionCard>
                                    <CardIcon>🚀</CardIcon>
                                    <CardContent>
                                        <CardTitle>Our Vision</CardTitle>
                                        <CardText>A world where everyone interested in tech can learn, get their career growing, and bring new ideas to life.</CardText>
                                    </CardContent>
                            </VisionCard>
                            </CardsContainer>
                        </ContentWrapper>
                    </div>

                    {/* Right Side - Features */}
                    <div className="col-lg-5">
                        <FeaturesWrapper>
                            <FeaturesGrid>
                                    {features.map((feature, index) => (
                                    <FeatureCard key={index}>
                                        <FeatureIcon>✓</FeatureIcon>
                                        <FeatureText>{feature}</FeatureText>
                                            </FeatureCard>
                                    ))}
                            </FeaturesGrid>
                        </FeaturesWrapper>
                    </div>
                </div>
            </div>
        </AboutSection>
        </>
    );
};

// Styled Components
const AboutSection = styled.section`
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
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
      radial-gradient(circle at 1px 1px, rgba(48, 26, 82, 0.03) 1px, transparent 0);
    background-size: 30px 30px;
    pointer-events: none;
  }

  @media (max-width: 992px) {
    padding: 4rem 1rem;
  }
`;

const ContentWrapper = styled.div`
  position: relative;
  z-index: 1;
`;

const SectionHeader = styled.div`
  margin-bottom: 2.5rem;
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
  font-size: 3rem;
    font-weight: 700;
    color: #301a52;
  line-height: 1.2;
  margin: 0;

    @media (max-width: 768px) {
    font-size: 2.2rem;
    }
    `;

const HighlightText = styled.span`
  color: #fcc101;
  position: relative;
`;

const MainDescription = styled.p`
  font-size: 1.1rem;
  line-height: 1.7;
  color: #555;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
        font-size: 1rem;
  }
`;

const CardsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
    `;

const BaseCard = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(48, 26, 82, 0.08);
  border-left: 4px solid;
  transition: all 0.3s ease;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 30px rgba(48, 26, 82, 0.12);
  }
`;

const MissionCard = styled(BaseCard)`
  border-left-color: #f24080;
    `;

const VisionCard = styled(BaseCard)`
    border-left-color: #fcc101;
    `;

const CardIcon = styled.div`
  font-size: 1.5rem;
  flex-shrink: 0;
  margin-top: 0.2rem;
`;

const CardContent = styled.div`
  flex: 1;
`;

const CardTitle = styled.h3`
  color: #301a52;
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 0.8rem;
  
  @media (max-width: 768px) {
    font-size: 1.2rem;
  }
`;

const CardText = styled.p`
  color: #666;
  line-height: 1.6;
  margin: 0;
  font-size: 0.95rem;
`;

const FeaturesWrapper = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  height: 100%;
  
  @media (max-width: 992px) {
    margin-top: 2rem;
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  width: 100%;
    `;

const FeatureCard = styled.div`
  background: white;
  padding: 1.2rem 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(48, 26, 82, 0.06);
  display: flex;
  align-items: center;
  gap: 0.8rem;
  transition: all 0.3s ease;
  border: 1px solid rgba(242, 64, 128, 0.1);
  
  &:hover {
    border-color: #f24080;
    transform: translateX(5px);
    box-shadow: 0 4px 15px rgba(48, 26, 82, 0.1);
  }
`;

const FeatureIcon = styled.span`
  color: #f24080;
  font-weight: bold;
  font-size: 1rem;
  flex-shrink: 0;
`;

const FeatureText = styled.p`
    color: #301a52;
    font-weight: 600;
  font-size: 0.85rem;
  margin: 0;
  line-height: 1.3;
  letter-spacing: 0.5px;
    `;

export default AboutT3;