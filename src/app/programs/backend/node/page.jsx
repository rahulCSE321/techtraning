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

// Styled Components for Why T3 Section
const WhyT3Section = styled.section`
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  
  @media (max-width: 768px) {
    padding: 3rem 1rem;
  }
`;

const WhyT3Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const WhyT3Title = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: #301a52;
  text-align: center;
  margin-bottom: 3rem;
  
  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  margin-bottom: 3rem;
`;

const ContentCard = styled.div`
  background: white;
  padding: 2.5rem;
  border-radius: 15px;
  box-shadow: 0 8px 30px rgba(48, 26, 82, 0.1);
  border-left: 4px solid #f24080;
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #301a52;
  margin-bottom: 1.5rem;
`;

const CardDescription = styled.p`
  color: #555;
  line-height: 1.7;
  margin-bottom: 1.5rem;
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const FeatureItem = styled.li`
  padding: 0.8rem 0;
  border-bottom: 1px solid #e9ecef;
  color: #555;
  position: relative;
  padding-left: 2rem;
  
  &:before {
    content: '✓';
    position: absolute;
    left: 0;
    color: #f24080;
    font-weight: bold;
  }
  
  &:last-child {
    border-bottom: none;
  }
  
  strong {
    color: #301a52;
  }
`;

const CourseSummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
`;

const SummaryCard = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
`;

const SummaryTitle = styled.h4`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
`;

const SummaryValue = styled.p`
  font-size: 1.3rem;
  font-weight: 700;
  margin: 0;
`;

const NodeProgram = () => {
    const nodeFAQs = [
        {
            question: "What is Node.js and why is it considered important for web development?",
            answer: "Node.js is a JavaScript runtime on the Chrome V8 engine for building scalable network applications. It has a lot of utility in backend development due to its non-blocking, event-driven architecture that makes it pretty efficient for real-time applications, APIs, and web servers. This way, the developer can use JavaScript both in the client and server-side to simplify the process."
        },
        {
            question: "Who can apply for the Node.js industrial training course?",
            answer: "Our Node.js industrial training is available for freshers, graduates, and working professionals looking to add some skills to their list in backend development. It's a course that would help you take you from scratch to the advanced topics whether you are a beginner to web development or experienced."
        },
        {
            question: "What do I learn during the Node.js industrial training program?",
            answer: "You will cover core Node.js concepts such as asynchronous programming, building RESTful APIs, working with databases (for example, MongoDB, MySQL), authentication, and authorization techniques, managing file systems, deploying an application, and much more. You will also do real-world projects."
        },
        {
            question: "Do I need prior knowledge of JavaScript or backend development to join this course?",
            answer: "This would require previous knowledge of JavaScript, not mandatory to pursue this industrial training for Node.js, as its core training comprises all fundamental basics of both JavaScript and back-end developing. As it is said, better basic knowledge on programming fundamentals and web-based technologies."
        },
        {
            question: "During this industrial training for Node.js, which types of projects do I do?",
            answer: "Through this training, you will have the opportunity to work on various real-time projects in application of the skill gained. The projects consist of API building, designing server-side applications, usage of database, and releasing Node.js applications. That would bring the hands-on exposure as well as a portfolio that would come handy when pitching at any firm."
        },
        {
            question: "What opportunities are there with a Node.js industrial trainee after its completion?",
            answer: "It is one of the most demanded skills in backend development so after doing this industrial training you can go ahead for working opportunities like a Node.js Developer, Backend Developer, Full-stack Developer, API Developer, and many more Web Developers. Because many tech companies are looking for good developers, this is one promising area to join."
        },
        {
            question: "How does the job placement support from the training program work?",
            answer: "Our Node.js industrial training program offers career support services including resume building, mock interviews, and job placement. We will prepare you and introduce you to the top companies seeking skilled Node.js developers."
        },
        {
            question: "How long is the Node.js industrial training program?",
            answer: "The Node.js industrial training program is usually 6 months long, with a theoretical class and practical experience all along. You will find online and offline training to suit your choice."
        }
    ];

        
    
        
    return (
        <>
       
        <div>
            <ProgramBanner>
                <h1 className="text-white text-center">Node.js Industrial Training In Noida</h1>
            </ProgramBanner>
            
            <ProgramOverview
                description="Master Node.js Programming at T3 The Tech Training, powered by Scriza. Take your backend development to the next level! Our 6 months of Node.js Industrial Training In Noida is specially designed to build a strong foundation in one of the most in-demand backend technologies in the industry.This well-rounded training combines theoretical knowledge with hands-on experience to equip you with practical skills essential for real-world backend development. Whether you're aiming to become a full-stack developer or specialize in server-side programming, this course prepares you for success in today's tech-driven world."
            />
            
            <WhyLearn 
                title="Why Learn Node JS?" 
                subtitle="Node.js – JavaScript Everywhere"
                description="Node.js is one of the most popular backend technologies, because it offers high performance and scalability, along with great efficiency. Non-blocking event-driven architecture makes it perfectly suited for applications requiring high performance such as web servers, real-time applications, and APIs. Learning Node.js will open many career avenues in the growing field of backend development.Be one of the master Node.js developers! Apply to T3 The Tech Training, Noida, and take home the skills to deliver scalable, high-performance applications.Contact us today to know about the registration, timings, and fees.Do not get left behind! Take your seat now and let your journey to being a Node.js developer start with the best Noida training!" 
            />

            <WhyT3Section>
                <WhyT3Container>
                    <WhyT3Title>Why T3 The Tech Training for Node.js Development?</WhyT3Title>
                    
                    <ContentGrid>
                        <ContentCard>
                            <CardTitle>Comprehensive Learning Journey</CardTitle>
                            <CardDescription>
                                At T3 The Tech Training, we prepare you fully with whatever you would need to become a proficient Node.js developer. And our course takes the shape of:
                            </CardDescription>
                            <FeatureList>
                                <FeatureItem><strong>An introduction to Node.js:</strong> Know the core of the Node.js as well as its architecture and about how to manipulate it.</FeatureItem>
                                <FeatureItem><strong>Working with JavaScript:</strong> JavaScript is part of every one of the basics that Node.js has. So, master the Functions, Objects, and programming in an asynchrone style.</FeatureItem>
                                <FeatureItem><strong>Modules and NPM:</strong> Learn how to make modules and manage dependencies in your project using the Node Package Manager (NPM).</FeatureItem>
                                <FeatureItem><strong>Building REST APIs:</strong> Learn how to build strong RESTful APIs, which constitute the back end for most contemporary web applications.</FeatureItem>
                                <FeatureItem><strong>File Systems:</strong> Learn how to work with a file system in Node.js, both reading from and writing files.</FeatureItem>
                                <FeatureItem><strong>Work with a Database:</strong> Learn to integrate into and work with a database - like MongoDB, and MySQL.</FeatureItem>
                                <FeatureItem><strong>Authentication and Authorization:</strong> Learn to implement user authentication. Manage sessions with JWT and more</FeatureItem>
                                <FeatureItem><strong>Middleware:</strong> Learn how to use middleware functions and implement them in building your Node.js applications.</FeatureItem>
                                <FeatureItem><strong>Asynchronous Programming:</strong> Learn callbacks, promises, and async/await for asynchronous operations</FeatureItem>
                                <FeatureItem><strong>Testing and Debugging:</strong> learn best practices in testing and debugging of your applications.</FeatureItem>
                                <FeatureItem><strong>Deployment of Applications:</strong> learn to deploy your Node.js application to the cloud platform of Heroku and AWS</FeatureItem>
                            </FeatureList>
                        </ContentCard>

                        <ContentCard>
                            <CardTitle>Hands-On Learning</CardTitle>
                            <CardDescription>
                                At T3 The Tech Training, we believe that the way to success is through learning by doing. For the entire course of this program, you will be working on real-world projects, applying what you have learned to solve real-life problems. These projects will solidify your learning and provide you with a portfolio you can show to future employers.
                            </CardDescription>
                        </ContentCard>

                        <ContentCard>
                            <CardTitle>Experienced Trainers</CardTitle>
                            <CardDescription>
                                Our trainers are very experienced in backend development and Node.js. They will lead you through every module in the course and give you valuable insights, tips, and best practices that will turn you into a successful Node.js developer.
                            </CardDescription>
                        </ContentCard>

                        <ContentCard>
                            <CardTitle>Career Support</CardTitle>
                            <CardDescription>We are committed to support your career growth. Our career services are:</CardDescription>
                            <FeatureList>
                                <FeatureItem><strong>Resume Building:</strong> Get expert help in crafting a resume that showcases your skills and projects.</FeatureItem>
                                <FeatureItem><strong>Mock Interviews:</strong> Get yourself prepared with technical and HR interviews that might help you get to actual job opportunities.</FeatureItem>
                                <FeatureItem><strong>Job Placement Assistance:</strong> We will get you connected with some of the leading tech companies that hire Node.js developers.</FeatureItem>
                            </FeatureList>
                        </ContentCard>
                    </ContentGrid>

                    <CourseSummaryGrid>
                        <SummaryCard>
                            <SummaryTitle>Course Length</SummaryTitle>
                            <SummaryValue>6 Months</SummaryValue>
                        </SummaryCard>
                        <SummaryCard>
                            <SummaryTitle>Mode</SummaryTitle>
                            <SummaryValue>Online & Offline</SummaryValue>
                        </SummaryCard>
                        <SummaryCard>
                            <SummaryTitle>Eligibility</SummaryTitle>
                            <SummaryValue>All Levels</SummaryValue>
                        </SummaryCard>
                        <SummaryCard>
                            <SummaryTitle>Certification</SummaryTitle>
                            <SummaryValue>Industry Recognized</SummaryValue>
                        </SummaryCard>
                    </CourseSummaryGrid>

                    <ContentCard>
                        <CardTitle>Unique Features of Our Node.js Training Program</CardTitle>
                        <FeatureList>
                            <FeatureItem><strong>Real-Time Projects:</strong> Work on real Node.js projects that have actual problems to solve.</FeatureItem>
                            <FeatureItem><strong>Lifetime Access:</strong> Lifetime access to all the course material and updated materials.</FeatureItem>
                            <FeatureItem><strong>Live Sessions:</strong> Attend live classes. Get recorded content for easier revision.</FeatureItem>
                            <FeatureItem><strong>High in Demand Skills:</strong> Learn Node.js skills that are in high demand in backend development.</FeatureItem>
                            <FeatureItem><strong>Flex timings:</strong> One can choose batches either on weekday or weekends as per his/her schedule.</FeatureItem>
                        </FeatureList>
                    </ContentCard>
                </WhyT3Container>
            </WhyT3Section>
            
            <TechBenefits />
            <CourseCurriculum />
            <TrainingProgram title="Node JS" />
            <WhoShouldAttend />
            <CourseDuration 
                title="Node JS"
                description="Node.js is an essential skill for modern backend and full-stack developers, and our intensive training program provides the ideal environment to master it. Through hands-on projects and expert mentorship, you'll gain the practical skills needed to build scalable server applications and pursue high-value opportunities in the tech industry." 
            />
            <FAQSection 
                title="FAQs About Industrial Training For Effectiveness in Node.js"
                faqs={nodeFAQs}
            />
        </div>
        </>
    );
};

export default NodeProgram;