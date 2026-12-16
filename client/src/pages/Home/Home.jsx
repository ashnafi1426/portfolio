import { MotionConfig } from 'framer-motion';
import { useRole } from '../../context/RoleContext';
import Hero from '../../components/Hero/Hero';
import PlatformsStrip from '../../components/PlatformsStrip/PlatformsStrip';
import About from '../../components/About/About';
import CaseStudies from '../../components/CaseStudies/CaseStudies';
import Services from '../../components/Services/Services';
import Portfolio from '../../components/Portfolio/Portfolio';
import Mobile from '../../components/Mobile/Mobile';
import Skills from '../../components/Skills/Skills';
import Process from '../../components/Process/Process';
import Resume from '../../components/Resume/Resume';
import Contact from '../../components/Contact/Contact';

const Home = () => {
  const { activeRole } = useRole();

  const renderRoleOrderedSections = () => {
    if (activeRole === 'fullstack') {
      return (
        <>
          <Portfolio />
          <Skills />
          <About />
          <Services />
          <CaseStudies />
          <Mobile />
        </>
      );
    }

    if (activeRole === 'mobile') {
      return (
        <>
          <Mobile />
          <About />
          <Skills />
          <Portfolio />
          <CaseStudies />
          <Services />
        </>
      );
    }

    // Default: Marketing (smm)
    return (
      <>
        <About />
        <CaseStudies />
        <Services />
        <Portfolio />
        <Mobile />
        <Skills />
      </>
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <PlatformsStrip />
      {renderRoleOrderedSections()}
      <Process />
      <Resume />
      <Contact />
    </MotionConfig>
  );
};

export default Home;
