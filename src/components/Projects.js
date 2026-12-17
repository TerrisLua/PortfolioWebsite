import React from 'react';
import './Projects.css';

/* =========================================
   PROJECT DATA
========================================= */

const projects = [
  {
    title: 'Olist E-commerce Data Pipeline',

    category: 'Data Engineering',

    description:
      'An e-commerce data engineering pipeline processing over 1.5 million source records across nine datasets using a medallion architecture, with data ingestion, validation, transformation and automated testing.',

    technologies: [
      'Python',
      'SQL',
      'PySpark',
      'Databricks',
      'Delta Lake',
      'dbt',
      'pytest',
      'CI/CD',
      'Apache Airflow'
    ],



    status: 'In Progress',

    link: 'https://github.com/TerrisLua/ecommerce-data-engineering-pipeline',

    image: '/assets/olist_img.png'
  },

  {
    title: 'Dota 2 ELT Pipeline',

    category: 'Data Engineering',

    description:
      'A containerised ELT pipeline that automates professional Dota 2 match data extraction, loading, transformation and daily reporting, with scheduled workflows and Slack task notifications.',

    technologies: [
      'Python',
      'SQL',
      'Apache Airflow',
      'dbt',
      'Docker',
      'PostgreSQL',
      'REST API',
      'OpenDota API',
      'Slack Webhooks',
      'SMTP'
    ],

    link: 'https://github.com/TerrisLua/airflow-dota2-pipeline-',

    image: '/assets/dota_img.png'
  },

  {
    title: 'Real-Time Event Tracking',

    category: 'Data Streaming',

    description:
      'An event-driven data pipeline that captures user interactions through Flask, streams events using Apache Kafka and stores processed data in PostgreSQL for real-time visualisation.',

    technologies: [
      'Python',
      'SQL',
      'Apache Kafka',
      'Apache ZooKeeper',
      'Flask',
      'PostgreSQL',
      'HTML',
      'CSS',
      'JavaScript'
    ],

    link: 'https://github.com/TerrisLua/flask-kafka-integration',

    image: '/assets/kafka_img.png'
  },

  {
    title: 'Crypto ETL Pipeline',

    category: 'Data Engineering',

    description:
      'An ETL pipeline that extracts cryptocurrency market data from the CoinMarketCap API, transforms JSON data using PySpark and stores it in PostgreSQL for interactive visualisation with Flask and Plotly.',

    technologies: [
      'Python',
      'SQL',
      'PySpark',
      'PostgreSQL',
      'SQLAlchemy',
      'Flask',
      'Plotly',
      'REST API',
      'CoinMarketCap API',
    ],

    link: 'https://github.com/TerrisLua/crypto-api-etl',

    image: '/assets/crypto_img.png'
  },

  {
    title: 'Social Network Web Application',

    category: 'Backend Development',

    description:
      'A Django-based social networking application featuring user authentication, profile management, media sharing, friend requests, REST APIs and real-time WebSocket chat.',

    technologies: [
      'Python',
      'Django',
      'Django REST Framework',
      'Django Channels',
      'REST API',
      'WebSocket'
    ],

    link: 'https://github.com/TerrisLua/socialnetworkdjango',

    image: '/assets/django_img.png'
  },

  {
    title: 'Database Migration',

    category: 'Data Engineering',

    description:
      'A Python-based database migration utility that automates schema creation and data migration from SQLite to PostgreSQL, with execution and error logging.',

    technologies: [
      'Python',
      'SQL',
      'SQLite',
      'PostgreSQL',
    ],

    link: 'https://github.com/TerrisLua/simple-migration',

    image: '/assets/mig_img.png'
  }
];


/* =========================================
   REUSABLE PROJECT CARD
========================================= */

const ProjectCard = ({ project }) => {
  return (
    <article className="portfolio-project-card">

      {/* Project thumbnail */}

      <div className="portfolio-project-thumbnail">

        <img
          src={project.image}
          alt={`${project.title} architecture`}
          className="portfolio-project-image"
          loading="lazy"
          width="800"
          height="450"
        />

      </div>


      {/* Project information */}

      <div className="portfolio-project-content">

        {/* Category and project status */}

        <div className="portfolio-project-meta">

          <span className="portfolio-project-category">
            {project.category}
          </span>

          {project.status && (
            <span className="portfolio-project-status">

              <span
                className="portfolio-project-status-dot"
                aria-hidden="true"
              />

              {project.status}

            </span>
          )}

        </div>


        {/* Project title */}

        <h3 className="portfolio-project-title">
          {project.title}
        </h3>


        {/* Project description */}

        <p className="portfolio-project-description">
          {project.description}
        </p>


        {/* Technology stack */}

        <div className="portfolio-project-stack">

          <h4 className="portfolio-project-stack-heading">
            Technology Stack
          </h4>

          <ul
            className="portfolio-project-technologies"
            aria-label="Technologies used"
          >

            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="portfolio-project-tag"
              >
                {technology}
              </li>
            ))}

            {project.plannedTechnologies?.map((technology) => (
              <li
                key={technology}
                className="portfolio-project-tag planned"
              >
                {technology} (Planned)
              </li>
            ))}

          </ul>

        </div>


        {/* GitHub repository link */}

        <div className="portfolio-project-footer">

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-project-link"
            aria-label={`View ${project.title} on GitHub`}
          >

            <i
              className="fab fa-github"
              aria-hidden="true"
            />

            <span>
              View on GitHub
            </span>

            <i
              className="fas fa-external-link-alt portfolio-project-external-icon"
              aria-hidden="true"
            />

          </a>

        </div>

      </div>

    </article>
  );
};


/* =========================================
   MAIN PROJECTS COMPONENT
========================================= */

const Projects = () => {
  return (
    <div className="portfolio-projects-section">

      {/* Section heading */}

      <div className="portfolio-projects-heading">

        <h2>
          Technical Projects
        </h2>

        <p>
          A selection of my projects in data engineering
          and software development.
        </p>

      </div>


      {/* Projects grid */}

      <div className="portfolio-projects-grid">

        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
          />
        ))}

      </div>


      {/* Additional GitHub projects */}

      <div className="portfolio-projects-more">

        <a
          href="https://github.com/TerrisLua?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="portfolio-projects-more-link"
        >

          <i
            className="fab fa-github"
            aria-hidden="true"
          />

          <span>
            Explore more on GitHub
          </span>

          <i
            className="fas fa-external-link-alt"
            aria-hidden="true"
          />

        </a>

      </div>

    </div>
  );
};

export default Projects;