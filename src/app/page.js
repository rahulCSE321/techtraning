import Banner from "./components/Banner";
import Career from "./components/Career";
import Courses from "./components/Courses";
import Programs from "./components/Programs";
import T3 from "./components/T3";
import Testimonials from "./components/Testimonials";
import Transform from "./components/Transform";

export const metadata = {
  title: "T3 Tech Training in Noida | Software Dev & Digital Marketing",
  description: "Join T3 Tech Training in Noida for industrial software development & digital marketing programs. Gain hands-on skills, expert guidance & career support.",
};

export default function Home() {

    return (
        <>

            <Banner />
            <T3 />
            <Career />
            <Programs />
            <Courses />
            <Testimonials />
            <Transform />
        </>
    );
}
