import React from 'react'
import Programs from '../components/Programs'
import Transform from '../components/Transform'

export const metadata = {
    title: 'Industrial Training Courses in Noida | T3 Tech Training',
    description: ' Join Industrial Training Courses in Noida at T3 Tech Training. Gain hands-on skills in software, web, mobile, AI & testing with expert mentors & projects.',
    alternates: {
        canonical: '<link rel="canonical" href="https://thetechtraining.in/training" />',   
    },
};

const training = () => {
    return (

        <div>
            <Programs />
            <Transform />
        </div>

    )
}

export default training;
