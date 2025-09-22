'use client';
import ProgramBanner from '@/app/components/ProgramBanner';
import ProgramOverview from '@/app/components/ProgramOverview';
import CourseDuration from '@/app/components/CourseDuration';
import FAQSection from '@/app/components/FAQSection';
import TrainingProgram from '@/app/components/TrainingProgram';
import WhoShouldAttend from '@/app/components/WhoShouldAttend';
import WhyLearn from '@/app/components/WhyLearn';
import React from 'react';
import CourseCurriculum from '@/app/components/CourseCurriculum';
import TechBenefits from '@/app/components/TechBenefits';
import styled from 'styled-components';
import Head from 'next/head';

const HighlightsContainer = styled.div`
  padding: 4rem 2rem;
  background-color: #f8f9fa;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: #301a52;
  margin-bottom: 3rem;
`;

const HighlightsList = styled.ul`
  list-style: none;
  padding: 0;
  max-width: 800px;
  margin: 0 auto;
  li {
    background-color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    margin-bottom: 1rem;
    box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    font-size: 1.1rem;
    color: #555;
  }
`;

const WhyT3Container = styled.div`
  padding: 4rem 2rem;
`;

const WhyT3Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const WhyT3Item = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  h4 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #F24080;
    margin-bottom: 1rem;
  }
  p {
    font-size: 1rem;
    line-height: 1.6;
    color: #555;
  }
`;



const MERNProgram = () => {
    return (
        <>
        
        <div>
            <ProgramBanner>
                <h1 className="text-white text-center">MERN Full Stack Industrial Training in Noida</h1>
            </ProgramBanner>
            <ProgramOverview
                description="Ever wanted to be a full-fledged web developer? T3 The Tech Training (powered by Scriza) is the best place for MERN Full Stack Training in Noida helping you get a job within just 6 months.

                 This course will equip you with the most in-demand skills related to MongoDB, Express.js, React.js, and Node.js (MERN) and provide real-world experience with live projects. Whether you are a student, beginner, or working professional looking to upgrade your knowledge and skills, this training will arm you to shine in today's fast-evolving field of web development.

"
            />
            <HighlightsContainer>
                <SectionTitle>Course Highlights</SectionTitle>
                <HighlightsList>
                    <li><strong>Duration:</strong> 6 months with hands-on intensive learning</li>
                    <li><strong>Mode:</strong> Online and in person.</li>
                    <li><strong>Real Projects in the Industries:</strong> The candidate becomes professional in a live project in the industry.</li>
                    <li><strong>Master Guides:</strong> The candidates get masterly exposure under professional full-stack developers.</li>
                    <li>Work on live projects by integrating all MERN stack components.</li>
                </HighlightsList>
            </HighlightsContainer>

            <WhyT3Container>
                <SectionTitle as="h3">Why T3 The Tech Training for MERN Full Stack in Noida?</SectionTitle>
                <WhyT3Grid>
                    <WhyT3Item>
                        <h4>Taught by Experts</h4>
                        <p>Learn from industry professionals, teaching you with real-time case studies in class.</p>
                    </WhyT3Item>
                    <WhyT3Item>
                        <h4>Industry-Aligned Curriculum</h4>
                        <p>Our curriculum is based on the standards of industries. Hence, you are always ready to be placed in any workplace.</p>
                    </WhyT3Item>
                    <WhyT3Item>
                        <h4>Practice-Based Learning</h4>
                        <p>Realistic management of live projects simulating industry scenarios.</p>
                    </WhyT3Item>
                </WhyT3Grid>
            </WhyT3Container>

            <WhyLearn
                title="Why Learn MERN Stack?"
                subtitle="Full-Stack JavaScript Development."
                description="The MERN stack combines four powerful technologies that allow you to build complete web applications using just JavaScript. With its component-based architecture, non-blocking I/O, and document-oriented database, MERN enables rapid development of scalable, high-performance applications that are in high demand across industries."
            />
            <TechBenefits />
            <CourseCurriculum />
            <TrainingProgram title="MERN Stack" />
            <WhoShouldAttend />
            <CourseDuration
                title="MERN Stack"
                description="Our MERN Stack training provides comprehensive hands-on experience in building full-stack applications. You'll master both frontend and backend development using JavaScript, preparing you for exciting opportunities as a full-stack developer or for freelance projects."
            />
            <FAQSection title="MERN Stack" />
        </div>
        </>
    );
};

export default MERNProgram;