
import React from 'react';
import './Education.css';

/* =========================================
   EDUCATION DATA
========================================= */

const education = [
  {
    id: 'university',
    icon: 'graduation',

    title: 'Bachelor of Science in Computer Science',

    institution:
      'SIM Global Education, University of London',

    date: 'Oct 2020 - Jan 2024',

    honours: 'Second Class Honours (Upper Division)',

    summary:
      'Academic foundation in computer science, programming, databases and software development.',

    skills: [
      'Computer Science',
      'Programming',
      'Databases',
      'Algorithms',
      'Software Development'
    ]
  },

  {
    id: 'polytechnic',
    icon: 'engineering',

    title:
      'Diploma in Electrical & Electronic Engineering',

    institution: 'Singapore Polytechnic',

    date: 'Mar 2015 - Mar 2018',

    summary:
      'Developed an engineering foundation in electrical systems, electronics and technical problem-solving.',

    skills: [
      'Electrical Engineering',
      'Electronics',
      'Engineering Mathematics',
      'Problem-Solving'
    ]
  }
];


/* =========================================
   REUSABLE EDUCATION ICON
========================================= */

const EducationIcon = ({ type }) => {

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

    case 'graduation':
      return (
        <svg {...iconProps}>
          <path d="M2 10l10-5 10 5-10 5-10-5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
          <path d="M22 10v6" />
        </svg>
      );

    case 'engineering':
      return (
        <svg {...iconProps}>
          <rect
            x="5"
            y="5"
            width="14"
            height="14"
            rx="2"
          />

          <rect
            x="9"
            y="9"
            width="6"
            height="6"
          />

          <path d="M9 2v3" />
          <path d="M15 2v3" />
          <path d="M9 19v3" />
          <path d="M15 19v3" />
          <path d="M2 9h3" />
          <path d="M2 15h3" />
          <path d="M19 9h3" />
          <path d="M19 15h3" />
        </svg>
      );

    case 'award':
      return (
        <svg {...iconProps}>
          <circle
            cx="12"
            cy="8"
            r="6"
          />

          <path d="M8 13l-2 9 6-4 6 4-2-9" />
        </svg>
      );

    default:
      return null;
  }
};


/* =========================================
   EDUCATION COMPONENT
========================================= */

const Education = () => {

  return (

    <section
      className="education-section"
      aria-label="Educational background"
    >

      <div className="education-timeline">

        {education.map((edu) => (

          <div
            key={edu.id}
            className="education-timeline-item"
          >

            {/* Timeline icon */}

            <div
              className="education-timeline-icon"
              aria-hidden="true"
            >
              <EducationIcon type={edu.icon} />
            </div>


            {/* Timeline content */}

            <div className="education-timeline-content">

              {/* Education date */}

              <span className="education-date">
                {edu.date}
              </span>


              {/* Education card */}

              <article className="education-box">

                {/* Qualification */}

                <div className="education-card-header">

                  <h3 className="education-title">
                    {edu.title}
                  </h3>

                  <p className="education-institution">
                    {edu.institution}
                  </p>

                </div>


                {/* Academic honours */}

                {edu.honours && (

                  <div className="education-honours">

                    <EducationIcon type="award" />

                    <span>
                      {edu.honours}
                    </span>

                  </div>

                )}


                {/* Education description */}

                <p className="education-summary">
                  {edu.summary}
                </p>


                {/* Academic skills */}

                <ul
                  className="education-skills"
                  aria-label="Academic knowledge and skills"
                >

                  {edu.skills.map((skill) => (

                    <li key={skill}>
                      {skill}
                    </li>

                  ))}

                </ul>

              </article>

            </div>

          </div>

        ))}

      </div>

    </section>

  );
};

export default Education;
