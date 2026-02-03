import React from 'react'
import Home from './Home'
import About from './About'
import Skills from './Portfolio'
import Contact from './Contact'
import Projects from './Projects'


const Pages = () => {
  return (
    <>
 
 <section id="home">
  <Home />
</section>

 <section id="about">
  <About />
</section>

<section id="portfolio">
  <Skills />
</section>

<section id="projects">
  <Projects/>
</section>

<section id="contact">
  <Contact />
</section>

    </>
  )
}

export default Pages
