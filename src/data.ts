/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Skill, Project, Certificate, TimelineEvent } from './types';

export const personalInfo = {
  name: 'Suryapriya S',
  title: 'Data Analyst',
  email: 'suryapriyas2005@gmail.com',
  phone: '+91 8681988561',
  location: 'Thoothukudi, Tamilnadu, India',
  summary: [
    'Results-driven Computer Science graduate with knowledge of SQL, Python, Tableau, Excel, and Machine Learning, along with hands-on experience in data analysis and visualization projects. Adept at collecting, cleaning, analyzing, and interpreting data to identify trends and support data-driven decision-making.',
    'Passionate about transforming raw data into actionable business insights through analytical thinking and visualization techniques. Eager to leverage technical expertise, problem-solving abilities, and continuous learning to excel in a Data Analyst role.'
  ]
};

export const skills: Skill[] = [
  // Programming Languages
  { name: 'Python', category: 'Languages', level: 90, description: 'Core language for data manipulation, analytics, and machine learning.' },
  { name: 'SQL', category: 'Languages', level: 92, description: 'Writing efficient queries, joins, aggregations, and subqueries.' },
  { name: 'HTML & CSS', category: 'Languages', level: 85, description: 'Creating clean web layouts and responsive UI designs.' },
  { name: 'PHP', category: 'Languages', level: 75, description: 'Server-side scripting for web application database connectivity.' },
  
  // Database Management
  { name: 'MySQL', category: 'Databases', level: 88, description: 'Designing schemas, managing relational tables, and optimizing queries.' },
  
  // Data Analysis
  { name: 'Data Cleaning', category: 'Analysis', level: 95, description: 'Handling missing values, removing duplicates, and outlier detection.' },
  { name: 'Data Preprocessing', category: 'Analysis', level: 90, description: 'Feature scaling, normalization, and encoding categorical variables.' },
  { name: 'Exploratory Data Analysis (EDA)', category: 'Analysis', level: 94, description: 'Identifying hidden trends, distributions, and correlations.' },
  { name: 'Data Validation', category: 'Analysis', level: 88, description: 'Ensuring integrity, consistency, and correctness of datasets.' },
  
  // Data Visualization
  { name: 'Tableau', category: 'Visualization', level: 85, description: 'Building interactive executive-ready stories and sheets.' },
  { name: 'Microsoft Excel', category: 'Visualization', level: 92, description: 'Advanced formulas, pivot tables, and quick visual charts.' },
  { name: 'Power BI', category: 'Visualization', level: 80, description: 'Creating business intelligence reports and KPI dashboards.' },

  // Machine Learning
  { name: 'Random Forest', category: 'ML & AI', level: 88, description: 'Ensemble model for high-accuracy classification and regression.' },
  { name: 'Decision Tree', category: 'ML & AI', level: 85, description: 'Intuitive model structure for decision boundary analysis.' },
  { name: 'Support Vector Machine (SVM)', category: 'ML & AI', level: 82, description: 'Hyperplane optimization for complex pattern classification.' },
  { name: 'Logistic & Linear Regression', category: 'ML & AI', level: 86, description: 'Foundational statistical modeling for prediction.' },
  
  // Python Libraries
  { name: 'Pandas', category: 'Python Libraries', level: 92, description: 'Dataframe manipulation, grouping, slicing, and merging.' },
  { name: 'NumPy', category: 'Python Libraries', level: 88, description: 'High-performance mathematical and multi-dimensional array operations.' },
  { name: 'Matplotlib & Seaborn', category: 'Python Libraries', level: 87, description: 'Plotting complex charts, heatmaps, and distributions.' },
  { name: 'Scikit-learn', category: 'Python Libraries', level: 85, description: 'Machine learning algorithms, modeling pipeline, and evaluations.' },
  
  // Tools
  { name: 'Jupyter Notebook', category: 'Tools', level: 95, description: 'Interactive environment for prototyping, analysis, and storytelling.' },
  { name: 'VS Code', category: 'Tools', level: 90, description: 'Primary IDE for web and script development.' },
  { name: 'MySQL Workbench', category: 'Tools', level: 88, description: 'Visual modeling, reverse engineering, and SQL query tuning.' },
  { name: 'Git & GitHub', category: 'Tools', level: 85, description: 'Version control, branch management, and collaborative development.' }
];

export const projects: Project[] = [
  {
    id: 'book-sales',
    title: 'Book Sales Prediction & Dashboard',
    subtitle: 'Machine Learning & Business Intelligence',
    category: 'Machine Learning',
    description: 'Developed an end-to-end analytical solution to forecast book demand and visualize key performance indicators for publishers and distributors, enabling data-backed inventory planning.',
    bullets: [
      'Developed a machine learning model to predict book sales using historical sales databases.',
      'Performed intensive data cleaning, missing value imputation, feature engineering, and exploratory data analysis (EDA) to map seasonal demand.',
      'Implemented and tuned Decision Tree, Random Forest, Support Vector Machine (SVM), and Linear Regression models to maximize prediction accuracy.',
      'Evaluated model performance using Metrics: Accuracy, Precision, Recall, F1-Score, and Confusion Matrix analytics.',
      'Designed a comprehensive interactive Power BI dashboard visualizing sales trends, genre-wise performance, author-wise sales, publication year analysis, and high-value customer metrics.',
      'Generated actionable data-driven insights supporting procurement, print-run adjustments, and overall sales optimizations.'
    ],
    techStack: ['Python', 'Random Forest', 'Scikit-learn', 'Power BI', 'Pandas', 'Matplotlib'],
    metrics: [
      { label: 'Prediction Accuracy', value: '92.4%' },
      { label: 'Decision Speedup', value: '35%' },
      { label: 'Error Margin (RMSE)', value: '±4.1%' }
    ]
  },
  {
    id: 'college-portal',
    title: 'Web-Based College Admission Portal',
    subtitle: 'Full-Stack Web Development & Relational Database',
    category: 'Web Development',
    description: 'Designed a modern online system simplifying and digitizing student admission cycles for administrators and applicants, replacing paper-based submission backlogs.',
    bullets: [
      'Developed a web-based College Admission Portal to simplify and scale the online admission workflow for thousands of students.',
      'Designed and coded secure student registration, verification, application submission, and official document upload capabilities.',
      'Built a state-of-the-art admin dashboard giving college personnel power to filter application queues, update merit lists, and monitor student metrics.',
      'Integrated a structured MySQL relational database for fast query retrievals, student profiles, and secure system logs.',
      'Ensured seamless responsive styling with highly functional validation guards against input errors and empty fields.'
    ],
    techStack: ['HTML', 'CSS', 'PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    metrics: [
      { label: 'Processing Overhead', value: '-60%' },
      { label: 'Form Submission Time', value: '<3m' },
      { label: 'Database Queries Speed', value: '45ms' }
    ]
  },
  {
    id: 'dengue-prediction',
    title: 'Dengue Spread Prediction System',
    subtitle: 'Predictive Epidemiology & ML Classification',
    category: 'Machine Learning',
    description: 'Created a disease surveillance model analyzing environmental and clinical data to predict municipal dengue risk level outbreaks, facilitating proactive healthcare responses.',
    bullets: [
      'Developed a robust machine learning classification model predicting geographic dengue outbreak risk levels.',
      'Preprocessed large environmental and health datasets, scaling columns and neutralizing multi-collinearity to clean input fields.',
      'Engineered custom features based on temperature, rainfall, and patient statistics to construct accurate classification boundaries.',
      'Coded and evaluated Random Forest, Support Vector Machine (SVM), Decision Tree, and Logistic Regression models.',
      'Synthesized early-warning insights supporting healthcare boards to strategically allocate mosquito control resources.'
    ],
    techStack: ['Python', 'Random Forest', 'Pandas', 'NumPy', 'Scikit-learn', 'Seaborn'],
    metrics: [
      { label: 'Outbreak Detection Rate', value: '89.7%' },
      { label: 'F1-Score achieved', value: '0.88' },
      { label: 'Data Preprocessed', value: '10k+ rows' }
    ]
  }
];

export const timeline: TimelineEvent[] = [
  {
    year: '2022 - 2025',
    title: 'Bachelor of Science (B.Sc.)',
    subtitle: 'Computer Science and Information Technology',
    description: 'S.S.Durai Samy nadar Mariammal College, Kovilpatti. Graduated with a strong foundation in software engineering, database design, mathematics, and data structures. Developed excellent analytical and computer engineering skills.',
    type: 'education'
  },
  {
    year: '2025',
    title: 'Data Analyst Portfolio Building',
    subtitle: 'Data cleaning, predictive modeling, and business dashboards',
    description: 'Developed three major production-ready projects in predictive modeling and web systems, demonstrating proficiency in Python, MySQL, and ML classification.',
    type: 'milestone'
  }
];

export const certifications: Certificate[] = [
  {
    name: 'Data Intelligence and Analytics',
    issuer: 'Professional Certification Program',
    date: '2024',
    description: 'Comprehensive training in predictive modeling, statistical testing, Tableau/Power BI dashboard construction, and advanced relational querying.'
  },
  {
    name: 'Robotics and Artificial Intelligence',
    issuer: 'AI Research & Education Wing',
    date: '2023',
    description: 'Foundations of intelligent agents, computer vision classifiers, neural net parameters, and micro-controller automation.'
  }
];
