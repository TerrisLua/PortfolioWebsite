
import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './Experience.css';

/* =========================================
   EXPERIENCE DATA
========================================= */

const experiences = [
  {
    id: 'ecommerce',
    icon: 'shopping-cart',

    title: 'E-commerce Operations',
    company: 'Self-Employed',
    date: 'Feb 2025 - Aug 2026',

    summary:
      'Managed an independent online reselling business, overseeing product sourcing, order fulfilment and customer relationships.',

    descriptions: [
      'Managed an online reselling business, handling product sourcing, order processing, fulfilment and customer communication.',
      'Coordinated with suppliers and customers regarding orders, shipping and delivery requirements.',
      'Maintained order records and managed multiple transactions while ensuring accurate fulfilment.',
      'Researched product pricing, shipping costs and market demand to support purchasing and pricing decisions.'
    ],

    skills: [
      'Business Operations',
      'Communication',
      'Market Research',
      'Supplier Coordination',
      'Customer Communication',
      'Analytical Thinking',
      'Problem-Solving'
    ]
  },

  {
    id: 'social-media',
    icon: 'megaphone',

    title: 'Social Media Marketing',
    company: 'Independent',
    date: 'Feb 2024 - Jan 2025',

    summary:
      'Co-managed a digital marketing venture focused on personal branding, content strategy and remote team coordination.',

    descriptions: [
      'Co-managed a digital marketing venture focused on personal branding and content strategy.',
      'Collaborated on platform-specific content plans, target audience research and posting schedules across multiple social platforms.',
      'Led a small remote team responsible for visual design, content delivery and tracking engagement metrics.',
      'Developed initiative, collaboration and long-term planning skills through hands-on execution.'
    ],

    skills: [
      'Team Leadership',
      'Communication',
      'Content Strategy',
      'Audience Research',
      'Performance Analysis',
      'Project Planning'
    ]
  },

  {
    id: 'synagie',
    icon: 'database',

    title: 'Junior Data Engineer',
    company: 'Synagie',
    date: 'May 2022 - Aug 2023',

    summary:
      'Developed ETL pipelines and data integration workflows to support business operations, analytics and reporting.',

    metrics: [
      {
        value: '5–7 hrs',
        label: 'Weekly Time Saved'
      },
      {
        value: '100,000+',
        label: 'Records Processed'
      },
      {
        value: '99.5%+',
        label: 'Data Quality'
      }
    ],

    descriptions: [
      'Developed ETL pipelines integrating APIs, databases and CSV files, saving multiple departments 5–7 hours of manual work weekly.',
      'Processed, cleaned and validated over 100,000 survey records to improve data accuracy and consistency.',
      'Identified and resolved data discrepancies in the product master list, maintaining over 99.5% data accuracy across SKU IDs and brand names.',
      'Documented data workflows and collaborated with analysts to align pipeline logic with reporting requirements.',
      'Explored Alibaba Cloud Function Compute for event-based Excel ingestion from Object Storage Service (OSS) into databases, reducing manual upload steps.',
      'Successfully balanced full-time Computer Science studies alongside full-time employment, demonstrating strong time management and commitment.'
    ],

    skills: [
      'Python',
      'SQL',
      'ETL',
      'Snowflake',
      'REST API',
      'Data Modelling',
      'SQL Optimisation',
      'Data Validation',
      'DBeaver',
      'Alibaba Cloud',
      'Excel',
      'SharePoint',
      'dbt',
      'Lazada API'
    ]
  }
];


/* =========================================
   REUSABLE EXPERIENCE ICON
========================================= */

const ExperienceIcon = ({ type }) => {
  const iconProps = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
  };

  switch (type) {

    case 'shopping-cart':
      return (
        <svg {...iconProps}>
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
      );

    case 'megaphone':
      return (
        <svg {...iconProps}>
          <path d="m3 11 18-5v12L3 14v-3z" />
          <path d="M7 15l2 6h4l-2-5" />
          <path d="M3 11H1v3h2" />
        </svg>
      );

    case 'database':
      return (
        <svg {...iconProps}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14a9 3 0 0 0 18 0V5" />
          <path d="M3 12a9 3 0 0 0 18 0" />
        </svg>
      );

    default:
      return (
        <svg {...iconProps}>
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V4h8v3" />
          <path d="M3 12h18" />
        </svg>
      );
  }
};


/* =========================================
   ACHIEVEMENT METRICS
========================================= */

const ExperienceMetrics = ({ metrics }) => {
  if (!metrics || metrics.length === 0) {
    return null;
  }

  return (
    <div className="experience-metrics">

      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="experience-metric"
        >
          <strong>{metric.value}</strong>

          <span>{metric.label}</span>
        </div>
      ))}

    </div>
  );
};


/* =========================================
   SKILL TAGS
========================================= */

const ExperienceSkills = ({ skills }) => {
  return (
    <ul
      className="experience-skills"
      aria-label="Relevant skills"
    >
      {skills.map((skill) => (
        <li key={skill}>
          {skill}
        </li>
      ))}
    </ul>
  );
};


/* =========================================
   MAIN EXPERIENCE COMPONENT
========================================= */

const Experience = () => {

  const [modalData, setModalData] = useState(null);

  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);


  /* Open modal */

  const openModal = (experience, event) => {
    previousFocusRef.current = event.currentTarget;

    setModalData(experience);
  };


  /* Close modal */

  const closeModal = () => {
    setModalData(null);
  };


  /* Modal keyboard and scroll accessibility */

  useEffect(() => {

    if (!modalData) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {

      /* Close modal using Escape */

      if (event.key === 'Escape') {
        setModalData(null);
      }

      /* Keep keyboard focus inside modal */

      if (event.key === 'Tab') {

        const elements =
          modalRef.current?.querySelectorAll(
            'button, a[href], input, select, textarea, [tabindex="0"]'
          );

        if (!elements || elements.length === 0) {
          return;
        }

        const firstElement = elements[0];

        const lastElement =
          elements[elements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === firstElement
        ) {
          event.preventDefault();

          lastElement.focus();

        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();

          firstElement.focus();
        }
      }
    };

    document.addEventListener(
      'keydown',
      handleKeyDown
    );

    return () => {

      document.body.style.overflow =
        previousOverflow;

      document.removeEventListener(
        'keydown',
        handleKeyDown
      );

      previousFocusRef.current?.focus();
    };

  }, [modalData]);


  /* =========================================
     RENDER EXPERIENCE TIMELINE
  ========================================= */

  return (
    <section
      className="experience-section"
      aria-label="Professional experience"
    >

      <div className="experience-timeline">

        {experiences.map((exp) => (

          <div
            key={exp.id}
            className="experience-timeline-item"
          >

            {/* Timeline icon */}

            <div
              className="experience-timeline-icon"
              aria-hidden="true"
            >
              <ExperienceIcon type={exp.icon} />
            </div>


            {/* Timeline content */}

            <div className="experience-timeline-content">

              {/* Employment date */}

              <span className="experience-date">
                {exp.date}
              </span>


              {/* Experience card */}

              <article className="experience-box">

                <div className="experience-card-header">

                  <h3 className="experience-title">
                    {exp.title}
                  </h3>

                  <p className="experience-company">
                    {exp.company}
                  </p>

                </div>


                {/* Short description */}

                <p className="experience-summary">
                  {exp.summary}
                </p>


                {/* Achievement metrics */}

                <ExperienceMetrics
                  metrics={exp.metrics}
                />


                {/* Featured skills */}

                <ExperienceSkills
                  skills={exp.skills.slice(0, 5)}
                />


                {/* More details button */}

                <button
                  type="button"
                  className="experience-details-btn"
                  onClick={(event) =>
                    openModal(exp, event)
                  }
                  aria-haspopup="dialog"
                >
                  View experience details

                  <span aria-hidden="true">
                    →
                  </span>
                </button>

              </article>

            </div>

          </div>

        ))}

      </div>


      {/* =====================================
          EXPERIENCE DETAILS MODAL
      ===================================== */}

      {modalData && createPortal(

        <div
          className="experience-modal"
          onClick={closeModal}
        >

          <div
            ref={modalRef}
            className="experience-modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="experience-modal-title"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {/* Close button */}

            <button
              ref={closeButtonRef}
              type="button"
              className="experience-close-btn"
              aria-label="Close experience details"
              onClick={closeModal}
            >
              &times;
            </button>


            {/* Modal header */}

            <div className="experience-modal-header">

              <div className="experience-modal-icon">
                <ExperienceIcon
                  type={modalData.icon}
                />
              </div>

              <div className="experience-modal-heading">

                <span className="experience-date">
                  {modalData.date}
                </span>

                <h2 id="experience-modal-title">
                  {modalData.title}
                </h2>

                <p className="experience-company">
                  {modalData.company}
                </p>

              </div>

            </div>


            {/* Achievement metrics */}

            <ExperienceMetrics
              metrics={modalData.metrics}
            />


            {/* Responsibilities */}

            <h4>
              Responsibilities & Achievements
            </h4>

            <ul className="experience-responsibilities">

              {modalData.descriptions.map(
                (description) => (
                  <li key={description}>
                    {description}
                  </li>
                )
              )}

            </ul>


            {/* All relevant skills */}

            <h4>Tools & Skills</h4>

            <ExperienceSkills
              skills={modalData.skills}
            />

          </div>

        </div>,

        document.body

      )}

    </section>
  );
};

export default Experience;
