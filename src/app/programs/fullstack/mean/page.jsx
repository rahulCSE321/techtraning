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

const WhatYoullLearnContainer = styled.div`
  padding: 4rem 2rem;
`;

const WhatYoullLearnGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const WhatYoullLearnItem = styled.div`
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


const MEANProgram = () => {
    return (
        <>
       
        <div>
            <ProgramBanner>
                <h1 className="text-white text-center">MEAN Stack Industrial Training in Noida</h1>
            </ProgramBanner>
            <ProgramOverview
                description="T3. Tech Training under Scriza provides amazing  industrial training for 6 months. Complete knowledge for knowledge students provide appropriate skills with full awareness pertaining to MEAN developed on MongoDB, Express.js, Angular, and Node.js. This training will benefit fresh graduates who would get refreshed in their graduation subjects as well, IT enthusiasm of their young students or professionals looking to upscale their technical skills.
"
            />
            <HighlightsContainer>
                <SectionTitle>Course Highlights</SectionTitle>
                <HighlightsList>
                    <li><strong>Full Course:</strong> Develop your front end to the back-end.</li>
                    <li><strong>Industry Based Projects:</strong> LIVE projects for developing problem solving and development skills.</li>
                    <li><strong>Experienced Trainer:</strong> Experienced professionals from the industry with practical knowledge.</li>
                    <li><strong>Job Counseling:</strong> get a job kick-start for the career of a software developer.</li>
                    <li><strong>Flexible Time to Learn:</strong> You can opt either weekday or weekend batches.</li>
                </HighlightsList>
            </HighlightsContainer>

            <WhatYoullLearnContainer>
                <SectionTitle>What You&apos;ll Learn</SectionTitle>
                <WhatYoullLearnGrid>
                    <WhatYoullLearnItem>
                        <h4>Introduction to the MEAN Stack</h4>
                        <p>Learn what the MEAN stack is, and what the structure of development in the MEAN stack looks like.</p>
                    </WhatYoullLearnItem>
                    <WhatYoullLearnItem>
                        <h4>MongoDB</h4>
                        <p>Receive master classes in database management, CRUD operations, schema design and more.</p>
                    </WhatYoullLearnItem>
                     <WhatYoullLearnItem>
                        <h4>Express.js</h4>
                        <p>Develop server-side logic and APIs. Develop dynamic, responsive web Applications.</p>
                    </WhatYoullLearnItem>
                     <WhatYoullLearnItem>
                        <h4>Angular</h4>
                        <p>Learn real-time application development with Node.js.</p>
                    </WhatYoullLearnItem>
                    <WhatYoullLearnItem>
                        <h4>Full Stack Integration</h4>
                        <p>Integrate front-end and back-end components to develop complete applications.</p>
                    </WhatYoullLearnItem>
                    <WhatYoullLearnItem>
                        <h4>Version Control with Git</h4>
                        <p>Understand the importance of version control in collaborative work.</p>
                    </WhatYoullLearnItem>
                </WhatYoullLearnGrid>
            </WhatYoullLearnContainer>

            <WhyLearn
                title="Why Learn MEAN Stack?"
                subtitle="Enterprise-Grade JavaScript Development."
                description="The MEAN stack offers a structured approach to full-stack development with Angular's powerful frontend framework and Node.js's efficient backend runtime. With TypeScript's type safety across the entire stack and MongoDB's flexible document model, MEAN is ideal for building complex, data-driven applications."
            />
            <TechBenefits />
            <CourseCurriculum />
            <TrainingProgram title="MEAN Stack" />
            <WhoShouldAttend />
            <CourseDuration
                title="MEAN Stack"
                description="Our MEAN Stack training provides comprehensive experience in building end-to-end applications. You'll master Angular for dynamic UIs, Express/Node for backend services, and MongoDB for data persistence, preparing you for advanced full-stack development roles."
            />
            <FAQSection title="MEAN Stack" />
        </div>
        </>
    );
};

export default MEANProgram;