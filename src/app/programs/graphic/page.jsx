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

const graphicDesignFaqs = [
    {
        question: "How long does the Industrial Training in Graphic Designing last?",
        answer: "The duration of this training is approximately 2 to 3 months, but can be extended till the extent one wants by knowledge level and the speed of the learner. There are also weekend batches, so people can choose those as well."
    },
    {
        question: "Do I need to have any sort of experience or skills to join the training?",
        answer: "No experience is needed. A course for everyone, from beginners up to those who already have some skills in design but want to perfect their skills."
    },
    {
        question: "Do I get a certificate after completing the training?",
        answer: "Yes, after finalizing the course with good results, you will receive the certificate of completion and will be able to emphasize your resume by confirmed skill."
    },
    {
        question: "Will this training be combined with practical projects?",
        answer: "Absolutely! You will be given hands-on experience under this training program. With these, you'll work through live design projects on things such as a logo making or branding packages with graphics for digital marketing toward putting together a professional portfolio for yourself."
    },
    {
        question: "Job placement guarantee from the course.",
        answer: "Yes. We offer job placement assistance by getting you in touch with the best-class companies, agencies, or freelancing jobs. Here, we also train our students on how to create an ideal portfolio and how to face interviews."
    }
];



const GraphicDesigning = () => {
    return (
        <>
        
        <div>
            <WhatAppsLogo />
            <ProgramBanner>
                <h1 className="text-white text-center">Graphic Designing Industrial Training in Noida</h1>
            </ProgramBanner>
            <ProgramOverview
                description={
                    <>
                        Do you love creativity and visual storytelling? Are you looking to start or enhance your career in the fast-paced world of graphic design? Our <h2><strong>Graphic Designing Industrial Training in Noida</strong></h2> is an excellent course for students, fresh graduates, and aspiring professionals to learn and gain experience in the art of design. This course will give you the necessary skills and knowledge to perform in this competitive graphic design industry.
                    </>
                }
            />

            <ContentContainer bg="#f8f9fa">
                <SectionTitle>Why graphic designing as a career?</SectionTitle>
                <TextBlock>
                    It is the integral part of advertisements, marketing, branding, and digital media, so much work needs to be developed in fantastic logos, amazing social media posts, and what not. The demand for well-trained professionals is growing in this field of art, as this job leaves the room for creativity and also flexibility in jobs and offers freelancing opportunities to work with big brands or while working with them.
                </TextBlock>
                <SectionSubtitle><strong>Graphic Designing Industrial Training in Noida would turn a fresher into design master.</strong></SectionSubtitle>
                <TextBlock>
                    Our course covers all the latest designing tools, techniques, and trends that bring you out in front of the crowd in the marketplace.
                </TextBlock>
            </ContentContainer>

            <ContentContainer>
                <SectionTitle>What You&apos;ll Learn</SectionTitle>
                <ContentGrid>
                    <ContentItem><h4>Fundamentals of Graphic Design</h4><p>Understand principles of designing, colour theory, typography, and composition. Learn how elements combine together to create more attractive and aesthetically appealing designs.</p></ContentItem>
                    <ContentItem><h4>Design Softwares</h4><p>Get practical experience using common industry-standard software, including Adobe Photoshop, Illustrator and InDesign by creating images, vector designs, and printing pages with materials.</p></ContentItem>
                    <ContentItem><h4>Logo and Branding Design</h4><p>Rememberable logos, full branding package including business cards, letterheads, brochures, etc</p></ContentItem>
                    <ContentItem><h4>Introduction to UI/UX Design</h4><p>Enter into the world of web and mobile application design, learn the basics of User Experience principles, and make some interactive, user-friendly interface.</p></ContentItem>
                    <ContentItem><h4>Digital Marketing Design</h4><p>Design social media, email marketing, and digital ads visual campaigns. Understand how design factors into a winning marketing approach.</p></ContentItem>
                    <ContentItem><h4>Portfolio Building</h4><p>Real-world projects with which to build a professional portfolio of work that demonstrates creativity as well as technical ability.</p></ContentItem>
                </ContentGrid>
            </ContentContainer>
            
            <ContentContainer bg="#f8f9fa">
                <SectionTitle>Why our Training?</SectionTitle>
                <ContentGrid>
                    <ContentItem><h4>Trainers bring practical experience</h4><p>You get educated from experts of industries with years of experience in graphic design. They give you insights into the process that will guide and mentor you.</p></ContentItem>
                    <ContentItem><h4>Practical learning</h4><p>We will utilize real live projects and case studies that prepare you for actual challenges of real life.</p></ContentItem>
                    <ContentItem><h4>Current curriculum</h4><p>The contents of our courses are being continuously updated in accordance with the current trends and updates in the graphic design area.</p></ContentItem>
                    <ContentItem><h4>Placement support</h4><p>We help the students get placements in the best organizations and provide them with freelance opportunities. So we make you employable.</p></ContentItem>
                    <ContentItem><h4>Infrastructural amenities</h4><p>You can learn in a live scenario with the latest tools and technology introduced into the designing industry.</p></ContentItem>
                </ContentGrid>
            </ContentContainer>

            <ContentContainer>
                <SectionTitle>Who can join?</SectionTitle>
                <TextBlock>
                This course is apt for all the students or young professionals who wish to have a profession in graphic designing. People who look forward to an upgrade on the knowledge about designs. All freelancers who require self-design of graphics.
                </TextBlock>
                <SectionSubtitle>Kick Off Graphic Design Now!</SectionSubtitle>
                <TextBlock>
                Our Graphic Designing Industrial Training in Noida is the perfect platform to learn, grow, and achieve your career goals. With hands-on experience and expert guidance, you’ll be ready to create impactful designs that stand out in the industry. Contact us now to enroll or to learn more about the program. Let your creativity take the center stage!
                </TextBlock>
            </ContentContainer>

            <CoreTechnologies />
            <ProgramsWeOffer />
            <FAQSection faqs={graphicDesignFaqs} title="Graphic Designing" />
        </div>
        </>
    );
};

export default GraphicDesigning;
