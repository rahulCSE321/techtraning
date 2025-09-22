'use client';
import CoreTechnologies from '@/app/components/CoreTechnologies';
import PageHeader from '@/app/components/PageHeader';
import ProgramBanner from '@/app/components/ProgramBanner';
import ProgramOverview from '@/app/components/ProgramOverview';
import ProgramsWeOffer from '@/app/components/ProgramsWeOffer';
import WhatAppsLogo from '@/app/components/WhatAppsLogo';
import React from 'react';
import styled from 'styled-components';
import FAQSection from '@/app/components/FAQSection';
import Head from 'next/head'; 

const ContentContainer = styled.div`
  padding: 4rem 2rem;
  background-color: ${props => props.bg || 'transparent'};
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: #301a52;
  margin-bottom: 3rem;
`;

const SectionSubtitle = styled.h3`
  text-align: center;
  font-size: 1.8rem;
  font-weight: 600;
  color: #301a52;
  margin: 3rem auto 1rem;
  max-width: 800px;
`;

const TextBlock = styled.p`
  max-width: 800px;
  margin: 0 auto 2rem auto;
  font-size: 1.1rem;
  line-height: 1.8;
  color: #555;
  text-align: center;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const ContentItem = styled.div`
  background-color: white;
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

const promptEngineeringFaqs = [
    {
        question: "What is prompt engineering?",
        answer: "Prompt engineering designing and iteratively refining instructions called prompts to get desirable output from AI systems like chat GPT"
    },
    {
        question: "Does it require prior experience with AI?",
        answer: "No experience knowledge required. Our course will have some fundamentals level content it suits even a beginner who does not possess experience in that area, so"
    },
    {
        question: "What kind of projects I will work on?",
        answer: "You will work on real projects of the world: generation of content prompts; analysis of data and even automation-related projects in customer support too."
    },
    {
        question: "Do I get a certificate?",
        answer: "Yes. After successful completion of the course, you would be provided with an industry recognized certificate."
    }
];



const PromptEngineering = () => {
    return (

    <>  
   
        <div>
            <WhatAppsLogo />
            <ProgramBanner>
                <h1 className="text-white text-center">Prompt Engineering Industrial Training in Noida</h1>
            </ProgramBanner>
            <ProgramOverview
                description={
                    <>
                        This is the age of artificial intelligence and machine learning that brings changes in industries and reforms of jobs. The good skill to be an aspirational employee for this growing industry will be to develop the exact instructions to AI systems. If you also desire to enter this fast-growing industry, then here is what you will seek and find at our <h2><strong>Prompt Engineering Industrial Training in Noida</strong></h2>
                        This is the purpose in designing the learning program that will teach you to be an expert on working effectively with tools such as ChatGPT, or some other natural language processing model. Know how is available for all learning users who are the students or the working professional, or else someone intends to switch the career - and experience actually works in the hands that create it.
                    </>
                }
            />

            <ContentContainer bg="#f8f9fa">
                <SectionTitle>Why join the Prompt Engineering industrial training by T3?</SectionTitle>
                <ContentGrid>
                    <ContentItem><h4>Extremely up-to-date for the present-day workplace</h4><p>All kinds of industries and companies, be it in the health and medical sector to marketing companies that require services from skilled workforces in working with those systems have applied AI systems. Real-world applications that bring capabilities.</p></ContentItem>
                    <ContentItem><h4>Emergence Career Opportunities</h4><p>This niche skill opening many other AI-related content creation and data analysis-related roles is prompt engineering. As soon as you reach the highest penetration level in AI, it will make you ready to take up the most challenging and well-paying jobs in the industry.</p></ContentItem>
                    <ContentItem><h4>Hands-on learning</h4><p>This is not just theory-based learning. You’ll get hands-on experience in designing, testing, and refining prompts to get optimal results from AI models. It’s a skill you’ll practice and master through real-world applications.</p></ContentItem>
                </ContentGrid>
            </ContentContainer>
            
            <ContentContainer>
                 <SectionTitle>Why Learn Industrial Training in Prompt Engineering From T3?</SectionTitle>
                 <ContentGrid>
                    <ContentItem><h4>Experienced Trainer</h4><p>Training by experts of the industry who are involved with AI and NLP work.</p></ContentItem>
                    <ContentItem><h4>Flexible Time</h4><p>It can be on weekdays, and weekends-according to one's requirement.</p></ContentItem>
                    <ContentItem><h4>Certification</h4><p>This enhances one's resume and gets certification.</p></ContentItem>
                    <ContentItem><h4>Career Guidance</h4><p>Get personalized guidance on applying to jobs and preparing for interviews.</p></ContentItem>
                 </ContentGrid>
            </ContentContainer>

            <ContentContainer bg="#f8f9fa">
                <SectionTitle>Who Can Attend?</SectionTitle>
                 <ContentGrid>
                    <ContentItem><h4>Students and Freshers</h4><p>If you’re just starting out in your career, this course is perfect for you.</p></ContentItem>
                    <ContentItem><h4>Working Professionals</h4><p>Upskill and stay relevant in your chosen profession.</p></ContentItem>
                    <ContentItem><h4>Entrepreneurs</h4><p>How to use AI for business scalability.</p></ContentItem>
                 </ContentGrid>
            </ContentContainer>
            
            <ContentContainer>
                <SectionSubtitle>Take That First Step to a Bright Career - The Tech Training Institute T3</SectionSubtitle>
                <TextBlock>
                Take this in-built skill and confidence to do the job without any glitches to this industry of AI with our industrial training on Prompt Engineering at Noida.
                </TextBlock>
                <TextBlock>
                Apply now to build your future in AI.
                </TextBlock>
            </ContentContainer>

            <CoreTechnologies />
            <ProgramsWeOffer />
            <FAQSection faqs={promptEngineeringFaqs} title="Prompt Engineering" />
        </div>
    </>
    );
};

export default PromptEngineering;
