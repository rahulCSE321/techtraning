'use client';

import { useRouter } from 'next/navigation';
import Head from 'next/head';
import React from 'react';
import styled from 'styled-components';




    const programs = [
        {
            id: 'frontend',
            title: "Frontend Development",
            description: "HTML, CSS, JavaScript, React.js, Angular, Next.js Build modern and responsive user interfaces.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
        },
        {
            id: 'backend',
            title: "Backend Development",
            description: "Java, Node.js, C#, Ruby, Python, PHP Master server-side logic and APIs.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 12v-2a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3Zm0 0v2a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3Zm0 0h2a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3h-2a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3Zm0 0h2a3 3 0 0 1 3-3V7a3 3 0 0 1-3-3h-2a3 3 0 0 1-3 3v2a3 3 0 0 1 3 3Z"/></svg>
        },
        {
            id: 'fullstack',
            title: "Full Stack",
        description: "MEAN, MERN Learn complete web app development frontend to backend.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22v-2m0-2v-2m-4-2H6a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h2m0-4H6a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h2m10 8h2a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1h-2m0-4h2a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1h-2m-4 8v2m0 2v2m0-12V6a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v2m-4 0V6a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2"/></svg>
        },
        {
            id: 'mobile',
            title: "Mobile App Development",
            description: "Android, Flutter Create high-performance mobile applications.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="7" y="2" width="10" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>
        },
        {
            id: 'digital',
            title: "Digital Marketing",
            description: "SEO, Ads, Social Media & Analytics – grow any business online.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 2.5a3.5 3.5 0 0 1 5 0L12 7l4.5-4.5a3.5 3.5 0 0 1 5 5L17 12l4.5 4.5a3.5 3.5 0 0 1-5 5L12 17l-4.5 4.5a3.5 3.5 0 0 1-5-5L7 12 2.5 7.5a3.5 3.5 0 0 1 0-5z"/></svg>
        },
        {
            id: 'database',
            title: "Database Management",
            description: "MySQL, PostgreSQL, Oracle, SQL Server, Cloud SQL Manage and scale databases efficiently.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
        },
        {
            id: 'testing',
            title: "Software Testing",
            description: "Manual & automation testing using tools like Selenium, JMeter, Postman, TestNG, Appium for quality assurance.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m14.5 6.5-4 4l-4 4L2 19l4.5-4.5 4-4 4-4Z"></path><path d="m14.5 6.5 5 5"></path><path d="m20.5 11.5-5-5"></path><path d="M12 22h8"></path><path d="m7 7-1.5 1.5"></path><path d="m12 12-1.5 1.5"></path></svg>
        },

        {
            id: 'graphic',
            title: " Graphic design ",
            description: "Design creative visuals using Photoshop, Illustrator & Figma.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m12 12-4-2.5"></path><path d="M12 12v5"></path><path d="m12 12 4-2.5"></path><path d="m12 12 4 2.5"></path><path d="m12 12-4 2.5"></path></svg>
        },
        {
            id: 'prompt',
            title: " Prompt Engineering",
            description: "Master prompt writing for ChatGPT and AI tools.",
        icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"></path><path d="M16 4h-4v4"></path><path d="M12 20v-4h4"></path><path d="M4 12v4h4"></path><path d="M20 12v4h-4"></path><path d="M16 8h4V4"></path></svg>
        }
    ];

const Programs = () => {
    const router = useRouter();

    const handleProgramSelect = (programId) => {
        router.push(`/programs/${programId}`);
    };

    return (
        <>
            
        <Container>
            <SectionHeader>
                <MainTitle>Training Courses</MainTitle>
                <SectionTitle>
                    We offer a comprehensive range of industrial training programs designed to equip you with the latest skills and technologies demanded by the industry.
                </SectionTitle>
            </SectionHeader>

            <ProgramsContainer>
                {programs.map((program, index) => (
                    <ProgramCard key={index} onClick={() => handleProgramSelect(program.id)}>
                        <IconWrapper>{program.icon}</IconWrapper>
                        <ContentWrapper>
                            <ProgramTitle>{program.title}</ProgramTitle>
                            <ProgramDescription>{program.description}</ProgramDescription>
                        </ContentWrapper>
                        <ArrowWrapper>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                        </ArrowWrapper>
                        </ProgramCard>
                ))}
            </ProgramsContainer>
        </Container>
        </>
    );
};

// Styled Components
const Container = styled.div`
    padding: 6rem 2rem;
    background-color: #f8f9fa;

    @media (max-width: 768px) {
        padding: 4rem 1rem;
    }
`;

const SectionHeader = styled.div`
    text-align: center;
    margin-bottom: 5rem;
    padding: 3rem 2rem;
    background: linear-gradient(135deg, #f5f7fa 0%, #eef2f7 100%);
    border-radius: 20px;
    max-width: 900px;
    margin-left: auto;
    margin-right: auto;

    @media (max-width: 768px) {
        padding: 2rem 1.5rem;
        margin-bottom: 3rem;
    }
`;

const MainTitle = styled.h2`
    font-size: 2.8rem;
    font-weight: 800;
    color: #301a52;
    margin-bottom: 1rem;
    line-height: 1.2;

    @media (max-width: 768px) {
        font-size: 2.2rem;
    }
`;

const SectionTitle = styled.p`
    font-size: 1.1rem;
    color: #555;
    max-width: 700px;
    margin: 0 auto;
    line-height: 1.6;

    @media (max-width: 768px) {
        font-size: 1rem;
    }
`;

const ProgramsContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2rem;
    max-width: 1200px;
    margin: 0 auto;
`;

const ProgramCard = styled.div`
    display: flex;
    align-items: center;
    background: #ffffff;
    border-radius: 12px;
    padding: 2rem;
    border: 1px solid #e9ecef;
    transition: all 0.3s ease;
    cursor: pointer;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.04);

    &:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.07);
        border-color: #6c5ce7;
    }

    &:hover svg {
        color: #6c5ce7;
    }
`;

const IconWrapper = styled.div`
    flex-shrink: 0;
    margin-right: 1.5rem;
    
    svg {
        width: 32px;
        height: 32px;
        color: #888;
        transition: color 0.3s ease;
    }
`;

const ContentWrapper = styled.div`
    flex-grow: 1;
`;

const ProgramTitle = styled.h3`
    font-size: 1.25rem;
    font-weight: 700;
    color: #333;
    margin: 0 0 0.5rem 0;
`;

const ProgramDescription = styled.p`
    color: #666;
    line-height: 1.5;
    font-size: 0.9rem;
    margin: 0;
`;

const ArrowWrapper = styled.div`
    flex-shrink: 0;
    margin-left: 1rem;
    
    svg {
        width: 24px;
        height: 24px;
        color: #ccc;
        transition: all 0.3s ease;
    }

    ${ProgramCard}:hover & svg {
        color: #6c5ce7;
        transform: translateX(5px);
  }
`;

export default Programs;

