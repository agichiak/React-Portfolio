import { motion } from 'framer-motion';

function Hero() {
  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h1>Hi, I'm Alvin 👋</h1>
      <p>I'm a coding instructor who builds clean, beginner-friendly web projects.</p>
      <a href="#projects" className="btn-primary">See My Work</a>
    </motion.section>
  );
}

export default Hero;