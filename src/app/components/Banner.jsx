'use client';
import React from 'react';
import styled, { keyframes } from 'styled-components';
import Image from 'next/image';
import { useModal } from '../contexts/ModalContext';
import CourseInquiryModal from './CourseInquiryModal';

const Banner = () => {
  const { showModal } = useModal();
  
  const handleButtonClick = () => {
    showModal(<CourseInquiryModal />);
  };
  return (
    <BannerContainer>
      <BackgroundImage
        src="/techyy.jpeg" 
        alt="Banner Background"
        fill
        priority
        style={{ objectFit: 'cover' }}
      />
      <ParticlesOverlay />
      <BannerContent>
        {/* <CompanyBadge>
          <BadgeIcon>🎓</BadgeIcon>
          <BadgeText>Professional Training Excellence</BadgeText>
        </CompanyBadge> */}
        
        <BannerTitle>
          Industrial Training 
          <HighlightSpan>Program</HighlightSpan>
          <UnderlineDecoration />
        </BannerTitle>
        
        <BannerDescription>
          <strong>T3 - The Tech Training</strong> founded by{' '}
          <StyledLink
            href="https://www.scriza.in/"
            target="_blank"
            rel="noopener noreferrer noindex nofollow"
          >
            Scriza Pvt. Ltd.
          </StyledLink>{' '}
          in Noida offers comprehensive hands-on industrial training programs 
          that bridge the gap between academic knowledge and industry demands.
        </BannerDescription>

        {/* <StatsContainer>
          <StatItem>
            <StatNumber>500+</StatNumber>
            <StatLabel>Students Trained</StatLabel>
          </StatItem>
          <StatItem>
            <StatNumber>95%</StatNumber>
            <StatLabel>Placement Rate</StatLabel>
          </StatItem>
          <StatItem>
            <StatNumber>50+</StatNumber>
            <StatLabel>Industry Partners</StatLabel>
          </StatItem>
        </StatsContainer> */}

        <CTAContainer>
          <PrimaryButton onClick={handleButtonClick}>
            <ButtonIcon>🚀</ButtonIcon>
            Start Your Journey
            <ButtonArrow>→</ButtonArrow>
          </PrimaryButton>
            {/* <SecondaryButton>
              <PlayIcon>▶</PlayIcon>
              Watch Demo
            </SecondaryButton> */}
        </CTAContainer>

        <TrustBadges>
          <TrustItem>✨ Industry Certified</TrustItem>
          {/* <TrustItem>🏆 Award Winning</TrustItem> */}
          <TrustItem>💼 Job Guaranteed</TrustItem>
        </TrustBadges>
      </BannerContent>

      <FloatingElements>
        <FloatingIcon style={{top: '15%', left: '10%', animationDelay: '0s'}}>💻</FloatingIcon>
        <FloatingIcon style={{top: '25%', right: '15%', animationDelay: '1s'}}>⚡</FloatingIcon>
        <FloatingIcon style={{bottom: '20%', left: '8%', animationDelay: '2s'}}>🎯</FloatingIcon>
        <FloatingIcon style={{bottom: '30%', right: '12%', animationDelay: '1.5s'}}>🔥</FloatingIcon>
      </FloatingElements>
    </BannerContainer>
  );
};

// Animations
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const float = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
`;

const pulse = keyframes`
  0%, 100% {
    transform: scale(1);
    opacity: 0.7;
  }
  50% {
    transform: scale(1.1);
    opacity: 1;
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

const particleFloat = keyframes`
  0%, 100% {
    transform: translateY(0px) translateX(0px);
    opacity: 0.3;
  }
  33% {
    transform: translateY(-30px) translateX(10px);
    opacity: 0.6;
  }
  66% {
    transform: translateY(-15px) translateX(-10px);
    opacity: 0.4;
  }
`;

// Styled Components
const BannerContainer = styled.div`
  position: relative;
  height: 100vh;
  min-height: 700px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;

  /* Professional gradient overlay with depth */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(ellipse at center, rgba(48, 26, 82, 0.7) 0%, rgba(15, 9, 35, 0.9) 100%),
                linear-gradient(135deg, rgba(74, 40, 124, 0.8), rgba(48, 26, 82, 0.9));
    z-index: 1;
  }

  /* Animated background pattern */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 75% 75%, rgba(252, 193, 1, 0.1) 0%, transparent 50%);
    z-index: 1;
    animation: ${particleFloat} 20s ease-in-out infinite;
  }

  @media (max-width: 768px) {
    height: 90vh;
    min-height: 600px;
  }
`;

const BackgroundImage = styled(Image)`
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 0;
`;

const ParticlesOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    radial-gradient(2px 2px at 20px 30px, rgba(255, 255, 255, 0.3), transparent),
    radial-gradient(2px 2px at 40px 70px, rgba(252, 193, 1, 0.4), transparent),
    radial-gradient(1px 1px at 90px 40px, rgba(255, 255, 255, 0.3), transparent),
    radial-gradient(1px 1px at 130px 80px, rgba(252, 193, 1, 0.4), transparent);
  background-repeat: repeat;
  background-size: 150px 120px;
  z-index: 1;
  animation: ${particleFloat} 15s linear infinite;
`;

const BannerContent = styled.div`
  position: relative;
  z-index: 2;
  max-width: 1000px;
  padding: 0 2rem;
  animation: ${fadeInUp} 1s ease-out;
`;

const CompanyBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  margin-bottom: 2rem;
  animation: ${fadeInUp} 1s ease-out 0.2s both;
`;

const BadgeIcon = styled.span`
  font-size: 1.2rem;
`;

const BadgeText = styled.span`
  color: white;
  font-size: 0.9rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const BannerTitle = styled.h1`
  position: relative;
  color: white;
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 800;
  margin-bottom: 2rem;
  line-height: 1.1;
  letter-spacing: -0.02em;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  animation: ${fadeInUp} 1s ease-out 0.4s both;
`;

const HighlightSpan = styled.span`
  display: block;
  background: linear-gradient(135deg, #FCC101 0%, #FFD700 50%, #FCC101 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  margin-top: 0.5rem;
  
  background-size: 200% auto;
  animation: ${shimmer} 3s linear infinite;
`;

const UnderlineDecoration = styled.div`
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
  height: 4px;
  background: linear-gradient(90deg, transparent, #FCC101, transparent);
  border-radius: 2px;
  animation: ${shimmer} 2s ease-in-out infinite;
`;

const BannerDescription = styled.p`
  color: rgba(255, 255, 255, 0.9);
  font-size: clamp(1rem, 2vw, 1.3rem);
  font-weight: 400;
  line-height: 1.7;
  max-width: 750px;
  margin: 0 auto 3rem;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  animation: ${fadeInUp} 1s ease-out 0.6s both;

  strong {
    color: #FCC101;
    font-weight: 700;
  }
`;

const StyledLink = styled.a`
  color: #FFD700;
  text-decoration: none;
  font-weight: 700;
  position: relative;
  transition: all 0.3s ease;

  &:hover {
    color: #FCC101;
    text-shadow: 0 0 8px rgba(252, 193, 1, 0.6);
  }

  &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 2px;
    bottom: -2px;
    left: 0;
    background: linear-gradient(90deg, transparent, #FCC101, transparent);
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  &:hover::after {
    transform: scaleX(1);
  }
`;

const StatsContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin: 3rem 0;
  animation: ${fadeInUp} 1s ease-out 0.8s both;

  @media (max-width: 768px) {
    gap: 2rem;
    flex-wrap: wrap;
  }
`;

const StatItem = styled.div`
  text-align: center;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 1.5rem;
  border-radius: 16px;
  min-width: 140px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.15);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
`;

const StatNumber = styled.div`
  color: #FCC101;
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1;
  margin-bottom: 0.5rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`;

const StatLabel = styled.div`
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.9rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const CTAContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  margin: 3rem 0;
  animation: ${fadeInUp} 1s ease-out 1s both;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }
`;

const PrimaryButton = styled.button`
  background: linear-gradient(135deg, #FCC101 0%, #FFD700 100%);
  color: #301a52;
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 700;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 8px 25px rgba(252, 193, 1, 0.4);
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: linear-gradient(135deg, #FFD700 0%, #FCC101 100%);
    transform: translateY(-3px);
    box-shadow: 0 12px 35px rgba(252, 193, 1, 0.6);
  }

  &:active {
    transform: translateY(-1px);
  }
`;

const SecondaryButton = styled.button`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  color: white;
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(255, 255, 255, 0.2);
  }
`;

const ButtonIcon = styled.span`
  font-size: 1.2rem;
`;

const ButtonArrow = styled.span`
  font-size: 1.2rem;
  transition: transform 0.3s ease;

  ${PrimaryButton}:hover & {
    transform: translateX(3px);
  }
`;

const PlayIcon = styled.span`
  font-size: 1rem;
  margin-left: -2px;
`;

const TrustBadges = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 3rem;
  animation: ${fadeInUp} 1s ease-out 1.2s both;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    gap: 1rem;
  }
`;

const TrustItem = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  font-weight: 500;
  padding: 0.5rem 1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  backdrop-filter: blur(5px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;

  &:hover {
    color: white;
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-2px);
  }
`;

const FloatingElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 1;
`;

const FloatingIcon = styled.div`
  position: absolute;
  font-size: 2rem;
  animation: ${float} 6s ease-in-out infinite;
  opacity: 0.3;
  filter: blur(0.5px);

  @media (max-width: 768px) {
    display: none;
  }
`;

export default Banner;
// 'use client';
// import React from 'react';
// import styled from 'styled-components';
// import Image from 'next/image';

// const Banner = () => {
//   return (
//     <BannerContainer>
//       <BackgroundImage
//         src="/techyy.jpeg" 
//         alt="Banner Background"
//         fill
//         priority
//         style={{ objectFit: 'cover' }}
//       />
//       <BannerContent>
//         <h1 style={{ fontSize: '3.5rem', fontWeight: '700', color: 'white', lineHeight: '1.2', letterSpacing: '-0.02em' }}>Industrial Training <span style={{ color: '#FCC101' }}>Program</span></h1>
//         <BannerDescription>T3 - The Tech Training founded by{' '}
//               <a
//                 href="https://www.scriza.in/"
//                 target="_blank"
//                 rel="noopener noreferrer noindex nofollow"
//               >
//                 <strong style={{color: 'orange'}}>Scriza pvt. ltd.</strong>
//               </a>{' '}
//               in Noida offers hands-on industrial training programs that bridge
//               the gap between academics and industry demands.</BannerDescription>
//       </BannerContent>
//     </BannerContainer>
//   );
// };

// // Styled Components
// const BannerContainer = styled.div`
//   position: relative;
//   height: 70vh;
//   min-height: 600px;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   text-align: center;
//   overflow: hidden;

//   /* Professional gradient overlay */
//   &::before {
//     content: '';
//     position: absolute;
//     top: 0;
//     left: 0;
//     right: 0;
//     bottom: 0;
//     background: linear-gradient(135deg, rgba(48, 26, 82, 0.85), rgba(74, 40, 124, 0.75));
//     z-index: 1;
//   }

//   @media (max-width: 768px) {
//     height: 60vh;
//     min-height: 500px;
//   }
// `;

// const BackgroundImage = styled(Image)`
//   position: absolute;
//   width: 100%;
//   height: 100%;
//   z-index: 0;
// `;

// const BannerContent = styled.div`
//   position: relative;
//   z-index: 2;
//   max-width: 900px;
//   padding: 0 2rem;
// `;

// const BannerTitle = styled.h1`
//   color: white;
//   font-size: 3.5rem;
//   font-weight: 700;
//   margin-bottom: 2rem;
//   line-height: 1.2;
//   letter-spacing: -0.02em;

//   span {
//     color: #FCC101;
//     display: block;
//     font-size: 3.5rem;
//     margin-top: 0.5rem;
//   }

//   @media (max-width: 768px) {
//     font-size: 2.5rem;
    
//     span {
//       font-size: 2.5rem;
//     }
//   }

//   @media (max-width: 480px) {
//     font-size: 2rem;
    
//     span {
//       font-size: 2rem;
//     }
//   }
// `;

// const BannerDescription = styled.p`
//   color: rgba(255, 255, 255, 0.95);
//   font-size: 1.25rem;
//   font-weight: 400;
//   line-height: 1.6;
//   max-width: 700px;
//   margin: 0 auto;

//   @media (max-width: 768px) {
//     font-size: 1.1rem;
//   }

//   @media (max-width: 480px) {
//     font-size: 1rem;
//   }
// `;

// export default Banner;