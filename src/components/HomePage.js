
import React, { useState } from 'react';

import Navbar from './Navbar';
import Projects from './Projects';
import Experience from './Experience';
import Education from './Education';
import Skills from './Skills';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faDownload,
  faMapMarkerAlt,
  faBriefcase,
  faGraduationCap,
  faCode,
  faBrain
} from '@fortawesome/free-solid-svg-icons';

import './HomePage.css';


/* =========================================
   ABOUT NAVIGATION TABS
========================================= */

const tabs = [
  { id: 'aboutMe', label: 'About Me' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' }
];


/* =========================================
   PROFESSIONAL INFORMATION
========================================= */

const professionalDetails = [
  {
    icon: faBriefcase,
    label: 'Professional Experience',
    value: '1+ Years in Data Engineering'
  },
  {
    icon: faGraduationCap,
    label: 'Education',
    value: 'BSc Computer Science (Hons)'
  },
  {
    icon: faCode,
    label: 'Core Technologies',
    value: 'Python, SQL, ETL / ELT'
  },
  {
    icon: faBrain,
    label: 'Technical Interests',
    value: 'Data Engineering, AI, Backend Development'
  }
];


/* =========================================
   CONTACT INFORMATION
========================================= */

const github = 'https://github.com/TerrisLua';

const linkedin =
  'https://www.linkedin.com/in/terris-l-4a5842130/';

const email = 'luaterris880@gmail.com';


/* =========================================
   REUSABLE SOCIAL LINKS
========================================= */

const SocialLinks = () => (
  <div className="social-links">

    <a
      href={linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      data-hover="LinkedIn"
    >
      <i
        className="fab fa-linkedin"
        aria-hidden="true"
      />
    </a>

    <a
      href={github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
      data-hover="GitHub"
    >
      <i
        className="fab fa-github"
        aria-hidden="true"
      />
    </a>

    <a
      href={`mailto:${email}`}
      aria-label="Email"
      data-hover="Email"
    >
      <i
        className="fas fa-envelope"
        aria-hidden="true"
      />
    </a>

  </div>
);


/* =========================================
   MAIN HOMEPAGE COMPONENT
========================================= */

const HomePage = () => {

  const [activeTab, setActiveTab] =
    useState('aboutMe');


  /* =======================================
     RENDER SELECTED ABOUT TAB
  ======================================= */

  const renderContent = () => {

    switch (activeTab) {

      case 'experience':

        return (
          <>
            <h2>My Experience</h2>
            <Experience />
          </>
        );


      case 'education':

        return (
          <>
            <h2>My Education</h2>
            <Education />
          </>
        );


      case 'skills':

        return (
          <>
            <h2>Skills</h2>
            <Skills />
          </>
        );


      default:

        return (

          <>

            <h2>About Me</h2>

            {/* Professional introduction */}

            <p>
              I'm a Computer Science graduate with a
              strong interest in data engineering,
              artificial intelligence, mathematics and
              software development. I enjoy solving
              technical problems and building practical
              solutions that address real-world business
              needs.
            </p>

            <p>
              My professional experience in data
              engineering includes developing ETL
              pipelines, integrating data from multiple
              sources, transforming datasets and ensuring
              data quality. I have worked with Python,
              SQL, APIs, databases and cloud-based
              technologies to deliver reliable data
              solutions.
            </p>

            <p>
              Outside of my professional experience,
              I continue to strengthen my technical
              capabilities through hands-on projects
              involving data pipeline architecture,
              distributed data processing, data modelling
              and workflow orchestration. I am also
              interested in exploring artificial
              intelligence and backend engineering.
            </p>


            {/* Professional information cards */}

            <div className="about-details">

              {professionalDetails.map(
                ({ icon, label, value }) => (

                  <div
                    className="detail-item"
                    key={label}
                  >

                    <div className="detail-heading">

                      <FontAwesomeIcon
                        icon={icon}
                        className="detail-icon"
                        aria-hidden="true"
                      />

                      <span className="detail-title">
                        {label}
                      </span>

                    </div>

                    <span className="detail-value">
                      {value}
                    </span>

                  </div>

                )
              )}

            </div>

          </>

        );

    }

  };


  /* =======================================
     PAGE LAYOUT
  ======================================= */

  return (

    <div className="portfolio-page">

      <Navbar />

      <main>

        {/* =================================
            HOMEPAGE HERO SECTION
        ================================= */}

        <section
          className="section home-section"
          id="home"
          aria-labelledby="hero-name"
        >

          <div className="home-content">


            {/* Professional introduction */}

            <div className="home-text">

              <p className="hero-eyebrow">
                Hello, I'm
              </p>

              <h1
                className="hero-name"
                id="hero-name"
              >
                Terris Lua<span>.</span>
              </h1>

              <p className="hero-role">
                Data Engineer
              </p>

              <p className="hero-description">
                Computer Science graduate with professional
                experience in ETL pipeline development,
                data integration and data quality.
                I enjoy building reliable data solutions
                that support real-world business needs.
              </p>


              {/* Availability status */}

              <div className="hero-availability-wrapper">

                <div className="hero-status">

                  <span
                    className="status-dot"
                    aria-hidden="true"
                  />

                  <span>
                    Open to full-time roles in Data Engineering,
                    AI & Backend Development
                  </span>

                </div>

              </div>


              {/* Main action buttons */}

              <div className="hero-actions">

                <a
                  href="/assets/TerrisLuaResume.pdf"
                  download
                  className="resume-button"
                >

                  <FontAwesomeIcon
                    icon={faDownload}
                    aria-hidden="true"
                  />

                  Download Résumé

                </a>

                <a
                  href="#projects"
                  className="hero-project-button"
                >

                  View Projects

                  <span aria-hidden="true">
                    →
                  </span>

                </a>

              </div>

            </div>


            {/* Profile photograph and contact information */}

            <div className="home-image">

              <img
                src="/assets/dp.jpg"
                alt="Terris Lua"
                className="profile-pic"
                width="180"
                height="180"
              />


              {/* Location */}

              <div className="profile-location">

                <FontAwesomeIcon
                  icon={faMapMarkerAlt}
                  aria-hidden="true"
                />

                <span>
                  Singapore
                </span>

              </div>


              {/* Social links */}

              <SocialLinks />

            </div>

          </div>

        </section>


        {/* =================================
            ABOUT SECTION
        ================================= */}

        <section
          className="section light"
          id="about"
          aria-label="About and qualifications"
        >

          <div className="about-container">


            {/* About sidebar */}

            <div
              className="about-sidebar"
              role="group"
              aria-label="Choose about section"
            >

              {tabs.map((tab) => (

                <button

                  key={tab.id}

                  type="button"

                  className={`tab-button ${
                    activeTab === tab.id
                      ? 'active'
                      : ''
                  }`}

                  aria-pressed={
                    activeTab === tab.id
                  }

                  onClick={() =>
                    setActiveTab(tab.id)
                  }

                >

                  {tab.label}

                </button>

              ))}

            </div>


            {/* Selected tab content */}

            <div className="about-content-wrapper">

              <div className="about-content">

                {renderContent()}

              </div>

            </div>

          </div>

        </section>


        {/* =================================
            PROJECTS SECTION
        ================================= */}

        <section
          className="section light"
          id="projects"
          aria-label="Projects"
        >
          <Projects />
      </section>

        {/* =================================
            CONTACT SECTION
        ================================= */}

        <footer
          className="section light contact-section"
          id="contact"
        >

          <h2>
            Get in touch
          </h2>

          <SocialLinks />

          <p className="contact-name">
            Terris Lua
          </p>

        </footer>

      </main>

    </div>

  );
};

export default HomePage;
