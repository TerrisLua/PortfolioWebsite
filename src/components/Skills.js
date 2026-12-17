
import React from 'react';
import './Skills.css';

/* =========================================
   SKILLS DATA
========================================= */

const skills = [
  {
    id: 'programming',
    category: 'Programming & Data Processing',
    icon: 'code',

    items: [
      'Python',
      'SQL',
      'PySpark',
      'Pandas'
    ]
  },

  {
    id: 'databases',
    category: 'Databases & Storage',
    icon: 'database',

    items: [
      'Snowflake',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'Delta Lake'
    ]
  },

  {
    id: 'engineering',
    category: 'Data Engineering',
    icon: 'workflow',

    items: [
      'ETL / ELT',
      'REST APIs',
      'Data Modelling',
      'Medallion Architecture',
      'Incremental Loading'
    ]
  },

  {
    id: 'platforms',
    category: 'Data Platforms & Cloud',
    icon: 'cloud',

    items: [
      'Databricks',
      'Apache Spark',
      'Alibaba Cloud'
    ]
  },

  {
    id: 'orchestration',
    category: 'Orchestration & Transformation',
    icon: 'network',

    items: [
      'Apache Airflow',
      'dbt',
      'Apache Kafka'
    ]
  },

  {
    id: 'quality',
    category: 'Data Quality & Testing',
    icon: 'shield',

    items: [
      'pytest',
      'Data Validation',
      'Data Reconciliation',
      'Deduplication',
      'Audit Logging',
      'Error Handling'
    ]
  },

  {
    id: 'devops',
    category: 'Development & DevOps',
    icon: 'git',

    items: [
      'Git',
      'GitHub',
      'Docker',
      'Linux',
      'VS Code',
      'DBeaver',
      'Jira'
    ]
  },

  {
    id: 'software',
    category: 'Software Development',
    icon: 'monitor',

    items: [
      'JavaScript',
      'Java',
      'C#',
      'HTML5',
      'CSS3',
      'React',
      'Flask'
    ]
  },

  {
    id: 'learning',
    category: 'Currently Developing',
    icon: 'book',

    fullWidth: true,

    items: [
      'AWS',
      'CI/CD',
      'Advanced dbt'
    ]
  }
];


/* =========================================
   REUSABLE SKILL CATEGORY ICONS
========================================= */

const SkillIcon = ({ type }) => {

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

    case 'code':
      return (
        <svg {...iconProps}>
          <path d="m8 6-6 6 6 6" />
          <path d="m16 6 6 6-6 6" />
          <path d="m14 4-4 16" />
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

    case 'workflow':
      return (
        <svg {...iconProps}>
          <rect
            x="3"
            y="3"
            width="7"
            height="7"
            rx="1"
          />

          <rect
            x="14"
            y="14"
            width="7"
            height="7"
            rx="1"
          />

          <path d="M10 6h4a4 4 0 0 1 4 4v4" />
          <path d="m15 11 3 3 3-3" />
        </svg>
      );

    case 'cloud':
      return (
        <svg {...iconProps}>
          <path d="M20 18H6a4 4 0 1 1 0-8 6 6 0 0 1 11-2 5 5 0 0 1 3 10z" />
        </svg>
      );

    case 'network':
      return (
        <svg {...iconProps}>
          <rect
            x="9"
            y="2"
            width="6"
            height="6"
            rx="1"
          />

          <rect
            x="2"
            y="16"
            width="6"
            height="6"
            rx="1"
          />

          <rect
            x="16"
            y="16"
            width="6"
            height="6"
            rx="1"
          />

          <path d="M12 8v4" />
          <path d="M5 16v-4h14v4" />
        </svg>
      );

    case 'shield':
      return (
        <svg {...iconProps}>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );

    case 'git':
      return (
        <svg {...iconProps}>
          <circle cx="6" cy="5" r="3" />
          <circle cx="6" cy="19" r="3" />
          <circle cx="18" cy="5" r="3" />
          <path d="M6 8v8" />
          <path d="M18 8a9 9 0 0 1-9 9H6" />
        </svg>
      );

    case 'monitor':
      return (
        <svg {...iconProps}>
          <rect
            x="2"
            y="3"
            width="20"
            height="14"
            rx="2"
          />

          <path d="M12 17v4" />
          <path d="M8 21h8" />
        </svg>
      );

    case 'book':
      return (
        <svg {...iconProps}>
          <path d="M12 7c-3-3-7-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V5c-3-1-7-1-10 2z" />
          <path d="M12 7v15" />
        </svg>
      );

    default:
      return null;
  }
};


/* =========================================
   SKILL CATEGORY CARD
========================================= */

const SkillCard = ({ skillCategory }) => {

  return (

    <article
      className={
        `skills-card ${
          skillCategory.fullWidth
            ? 'skills-card-full'
            : ''
        }`
      }
    >

      {/* Category header */}

      <div className="skills-card-header">

        <div className="skills-category-icon">

          <SkillIcon
            type={skillCategory.icon}
          />

        </div>

        <h3 className="skills-category-title">
          {skillCategory.category}
        </h3>

      </div>


      {/* Skills */}

      <ul className="skills-tags">

        {skillCategory.items.map((skill) => (

          <li key={skill}>
            {skill}
          </li>

        ))}

      </ul>

    </article>

  );
};


/* =========================================
   MAIN SKILLS COMPONENT
========================================= */

const Skills = () => {

  return (

    <section
      className="skills-section"
      aria-label="Technical skills"
    >

      <p className="skills-introduction">

        Technologies, tools and engineering practices
        I use to build reliable data solutions.

      </p>


      <div className="skills-grid">

        {skills.map((skillCategory) => (

          <SkillCard
            key={skillCategory.id}
            skillCategory={skillCategory}
          />

        ))}

      </div>

    </section>

  );
};

export default Skills;
