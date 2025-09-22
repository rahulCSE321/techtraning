'use client';
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import styled from 'styled-components';

const Courses = () => {
  const courses = [
    "React.js Training",
    "Java Training",
    "Node Training",
    "PHP Training",
    "Python Training",
    "Ruby & Rails Training",
    "Android/iOS App Training",
    "MySQL/MongoDB Training",
    "Figma/Graphic Training",
    "HTML/CSS Training",
    "Software Testing Training",
    "Digital Marketing Training"
  ];

  return (
    <PageContainer className="container-fluid">
      <Header className="text-center">
        <PreTitle>Our</PreTitle>
        <MainTitle>Industrial Training Technologies</MainTitle>
        <Subtitle>Learn. Build. Grow. Professional Training in Today's Hottest Technologies With T3</Subtitle>
      </Header>

      <CoursesWrapper className="container">
        <CoursesContainer>
          {courses?.map((course, index) => (
            <CourseChip key={index}>
              {course}
            </CourseChip>
          ))}
        </CoursesContainer>
      </CoursesWrapper>
    </PageContainer>
  );
};

// Styled Components
const PageContainer = styled.div`
  background: #f8f9fa;
  padding: 6rem 2rem;
  
  @media (max-width: 768px) {
    padding: 4rem 1rem;
  }
`;

const Header = styled.header`
  margin-bottom: 4rem;
  
  @media (max-width: 768px) {
  margin-bottom: 3rem;
  }
`;

const PreTitle = styled.span`
  display: block;
  color: #f24080;
  font-size: 1.1rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
`;

const MainTitle = styled.h2`
  color: #301a52;
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  line-height: 1.2;
  
  @media (max-width: 768px) {
    font-size: 2.2rem;
  }
  
  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const Subtitle = styled.p`
  color: #666;
  font-size: 1.2rem;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
  
  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const CoursesWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const CoursesContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
`;

const CourseChip = styled.div`
  background: white;
  color: #301a52;
  font-size: 1rem;
  font-weight: 500;
  padding: 0.8rem 1.5rem;
  border-radius: 50px;
  border: 1px solid #e9ecef;
transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: #301a52;
    color: white;
    border-color: #301a52;
    transform: translateY(-3px);
    box-shadow: 0 4px 15px rgba(48, 26, 82, 0.2);
  }
`;

export default Courses;