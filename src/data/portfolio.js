/**
 * Single source of truth for portfolio content.
 * Edit this file to update all pages.
 */

export const profile = {
  fullName: 'Nikhil Yadav',
  title: 'Tandem Developer',
  photo: '/photo.jpg',
  summary:
    'Tandem Developer with 6 years of hands-on expertise across enterprise NonStop systems—financial transaction processing, payment settlement, retail POS, and commercial banking. Proficient in TAL and C for mission-critical applications, Enscribe database design, Pathway server configuration, and secure integrations via REST APIs and SWIFT.',
  yearsExperience: 6,
  keyDomain: 'Payment & Banking',
  keyTech: 'TAL, Enscribe, Pathway',
  tagline: 'Building reliable, high-throughput systems for global payment and banking.',
}

/** Home page: domain areas and "what I do" sections */
export const homeDomainAreas = [
  {
    title: 'Payment Processing',
    description: 'Real-time authorization, clearing, and settlement for card and merchant transactions at scale.',
    icon: 'payment',
  },
  {
    title: 'Banking & FX',
    description: 'Cross-currency settlement, correspondent banking, trade finance, and SWIFT messaging.',
    icon: 'banking',
  },
  {
    title: 'Retail & POS',
    description: 'Point-of-sale, self-checkout, inventory reconciliation, and store network integration.',
    icon: 'retail',
  },
]

export const homeWhatIDo = [
  'Design and implement TAL transaction modules and Enscribe schemas for mission-critical systems.',
  'Optimize SQL and data access patterns for lower latency and higher throughput.',
  'Configure Pathway servers for high availability, load balancing, and message queuing.',
  'Integrate legacy Tandem systems with modern APIs (REST, SWIFT) and Java/ERP.',
  'Debug production issues using dump files, trap files, and system logs.',
  'Enforce security and compliance: RBAC, encryption, Guardian permissions, and audit trails.',
]

export const homeStrengths = [
  { label: 'Uptime & reliability', value: 'Five nines availability in production payment systems' },
  { label: 'Data integrity', value: 'Referential integrity, reconciliation, and recovery' },
  { label: 'Security & compliance', value: 'Cardholder data protection and payment industry standards' },
]

export const contact = {
  email: 'nikhil.sreev@gmail.com',
  phone: '+1 913-357-3794',
  linkedin: 'https://www.linkedin.com/in/ynikh912/',
  github: null, // add if available
}

export const projects = [
  {
    id: 'payment-settlement-mastercard',
    title: 'Real-Time Payment Settlement System',
    shortDescription:
      'TAL and Enscribe transaction processing for Mastercard payment settlement, supporting millions of daily financial transactions with guaranteed consistency and recovery.',
    businessProblem:
      'Mastercard needed a robust, high-throughput transaction processing backbone to support real-time payment settlement operations across regional processing centers. The system had to guarantee data consistency, support recovery capabilities, and maintain five nines availability while handling millions of daily financial transactions from point-of-sale and merchant batch workflows.',
    technicalSolution:
      'We built and extended TAL transaction processing modules on top of Enscribe database management systems, with Pathway server processes handling multi-threaded transaction routing, load balancing, and message queuing. Data models and schema structures were aligned to the full payment transaction lifecycle—authorization holds, clearing, settlement, and exception handling—with referential integrity constraints. Platform-level security controls included role-based access, encryption at rest in Enscribe files, and secure Pathway process authentication to protect cardholder data and meet payment security standards.',
    myContribution:
      'I designed and implemented the core TAL transaction processing modules and Enscribe database schemas. I developed and optimized SQL queries and data access patterns to reduce payment authorization latency by refining index strategies and execution plans. I configured Pathway server processes for multi-threaded routing and load balancing and debugged production defects using dump files, trap files, and system logs. I also optimized application performance through Pathway process tuning and Guardian file system configuration to support increased throughput during peak windows without adding hardware. I maintained version control and deployment processes and collaborated in agile teams on code reviews and sprint planning.',
    outcomes: [
      'Supported millions of daily financial transactions with guaranteed consistency and recovery.',
      'Reduced payment authorization latency via SQL and index optimization.',
      'Maintained five nines availability across regional processing centers.',
    ],
    technologies: ['Tandem NonStop', 'TAL', 'Enscribe', 'SQL', 'Pathway', 'GPC', 'REST APIs', 'Agile'],
    company: 'Mastercard',
    period: '2023 – Present',
  },
  {
    id: 'retail-pos-inventory-reconciliation',
    title: 'Retail POS & Inventory Reconciliation',
    shortDescription:
      'TAL stored procedures and batch modules for NCR retail point-of-sale and end-of-day settlement across regional store networks.',
    businessProblem:
      'NCR needed a reliable, scalable solution for retail point-of-sale inventory reconciliation and end-of-day settlement across multiple regional store networks. The system had to process settlement data with guaranteed file integrity, support self-checkout kiosks and ATM cash deposit networks, and enable rapid synchronization between store terminals and headquarters during peak retail hours.',
    technicalSolution:
      'We engineered TAL stored procedures and batch transaction modules on Enscribe databases to process end-of-day settlement data across store networks. Pathway server transaction routing was configured for self-checkout kiosk transaction captures and real-time communication with ATM and merchant payment processing. Enscribe data structures and indexed schemas were designed to support retail transaction history queries for fraud prevention and loss investigation, with Guardian file access control and role-based security restricting modifications to authorized reconciliation applications.',
    myContribution:
      'I built the TAL stored procedures and batch transaction modules for inventory reconciliation and developed and optimized SQL access paths for Enscribe retail transaction ledgers to accelerate nightly inventory count uploads and reduce offline synchronization time. I configured Pathway server transaction routing for self-checkout kiosks and diagnosed and corrected production defects in TAL compilation logic by examining system core files and Enscribe file corruption patterns. I enhanced Pathway message queue performance for financial imaging and check processing by tuning inter-process communication buffers and process priorities, and managed version control and deployment pipelines for Tandem retail applications.',
    outcomes: [
      'Guaranteed file integrity for end-of-day settlement across regional store networks.',
      'Accelerated nightly inventory uploads and reconciliation workflows.',
      'Real-time self-checkout and ATM network communication without bottlenecks.',
    ],
    technologies: ['Tandem NonStop', 'TAL', 'Enscribe', 'SQL', 'Pathway', 'C', 'REST APIs', 'EDI', 'Agile'],
    company: 'TCS – NCR Corporation',
    period: '2021 – 2022',
  },
  {
    id: 'cross-currency-fx-settlement-hsbc',
    title: 'Cross-Currency FX Settlement & Correspondent Banking',
    shortDescription:
      'TAL transaction modules for HSBC foreign exchange settlement and international wire transfers across the global correspondent banking network.',
    businessProblem:
      'HSBC required a reliable, compliant system for cross-currency foreign exchange settlement and international wire transfers across its global correspondent banking network. The solution had to process multi-currency cash position reconciliation, support trade finance and letter-of-credit workflows, and enable secure message delivery between domestic clearing and international SWIFT correspondent networks with proper acknowledgment validation.',
    technicalSolution:
      'We built TAL transaction modules on Enscribe databases for cross-currency FX settlement, processing international wire transfers and multi-currency cash position reconciliation. SQL query execution plans were optimized for trade finance ledgers and letter-of-credit workflows. Pathway server routing was configured for commercial banking payment instruction workflows with secure message delivery between domestic clearing and international SWIFT correspondent networks, including message acknowledgment validation. Enscribe schemas and indexed structures supported commercial banking analytics for credit risk and covenant compliance.',
    myContribution:
      'I developed the TAL transaction modules for FX settlement and international wire processing and optimized SQL execution plans for trade finance and letter-of-credit workflows to reduce nightly reconciliation batch times. I configured Pathway server routing for payment instruction workflows and SWIFT message delivery and implemented C language wrappers to integrate legacy Tandem commercial lending systems with Java-based ERP modules for accounts payable and receivable. I debugged production defects using core memory dumps and Enscribe file corruption analysis and applied Guardian file permissions and role-based security for treasury and FX applications.',
    outcomes: [
      'Processed international wire transfers and multi-currency reconciliation across HSBC’s global network.',
      'Reduced nightly reconciliation batch times via SQL and index optimization.',
      'Secure SWIFT message delivery with acknowledgment validation.',
    ],
    technologies: ['Tandem NonStop', 'TAL', 'Enscribe', 'SQL', 'Pathway', 'C', 'Java', 'SWIFT', 'REST APIs', 'Agile'],
    company: 'TCS – HSBC',
    period: '2019 – 2021',
  },
  {
    id: 'pathway-high-availability-config',
    title: 'Pathway Server High-Availability Configuration',
    shortDescription:
      'Pathway server configuration for multi-threaded transaction routing, load balancing, and five nines availability in distributed payment clearing.',
    businessProblem:
      'Distributed payment clearing systems needed to maintain five nines availability across regional processing centers while handling high transaction volume. The architecture required multi-threaded transaction routing, load balancing, and message queuing without single points of failure or bottlenecks during peak processing windows.',
    technicalSolution:
      'Pathway server processes were configured to handle multi-threaded transaction routing, load balancing, and message queuing for distributed payment clearing. System configuration parameters—Pathway server definitions, process priorities, and resource allocation—were analyzed and refined to align NonStop architecture with evolving demand and scaling requirements. Performance testing and load analysis were executed by simulating peak transaction volumes to validate scalability and identify bottlenecks in Pathway message processing and database concurrency.',
    myContribution:
      'I configured Pathway server processes for multi-threaded routing, load balancing, and message queuing and analyzed system configuration parameters to refine NonStop alignment with scaling requirements. I executed performance testing and load analysis by simulating peak volumes to validate scalability and identify bottlenecks. I tuned Pathway process priorities and inter-process communication buffers and created technical documentation for Pathway process configurations to support operational runbooks and knowledge transfer.',
    outcomes: [
      'Five nines availability across regional payment processing centers.',
      'Validated scalability and identified bottlenecks via load testing.',
      'Refined configuration for evolving payment processing demand.',
    ],
    technologies: ['Tandem NonStop', 'Pathway', 'GPC', 'Enscribe', 'Load Testing', 'Capacity Analysis'],
    company: 'Mastercard',
    period: '2023 – Present',
  },
  {
    id: 'sql-enscribe-optimization',
    title: 'SQL & Enscribe Query Optimization',
    shortDescription:
      'SQL query optimization, index strategies, and execution plan analysis to reduce latency and support increased payment volume throughput.',
    businessProblem:
      'Payment authorization latency from point-of-sale and merchant batch processing needed to be reduced without sacrificing data integrity. At the same time, the system had to support increased payment volume throughput during peak processing windows without adding hardware capacity.',
    technicalSolution:
      'SQL queries and data access patterns on Enscribe databases were developed and optimized using refined index strategies and execution plan analysis. Application performance was improved through Pathway process tuning, Guardian file system configuration refinement, and SQL query plan analysis. Data models and Enscribe schema structures were established with referential integrity aligned to payment transaction lifecycle requirements.',
    myContribution:
      'I developed and optimized SQL queries and data access patterns on Enscribe to reduce payment authorization latency and refined index strategies and execution plans. I performed SQL query plan analysis and application performance tuning through Pathway and Guardian configuration. I established data models and Enscribe schema structures with referential integrity and documented TAL application design, Enscribe data structures, and SQL optimization strategies for knowledge transfer.',
    outcomes: [
      'Reduced payment authorization latency via index and execution plan optimization.',
      'Supported increased throughput during peak windows without additional hardware.',
      'Documented optimization strategies for operational runbooks.',
    ],
    technologies: ['Enscribe', 'SQL', 'TAL', 'Pathway', 'Guardian', 'Query Optimization'],
    company: 'Mastercard',
    period: '2023 – Present',
  },
  {
    id: 'commercial-banking-integration-hsbc',
    title: 'Commercial Banking Legacy Integration',
    shortDescription:
      'C and Java integration between legacy Tandem commercial lending systems and enterprise ERP for accounts payable and receivable automation.',
    businessProblem:
      'HSBC needed to connect legacy Tandem commercial lending systems with modern Java-based enterprise resource planning modules to automate accounts payable and accounts receivable processing for corporate banking clients, while preserving security and data integrity.',
    technicalSolution:
      'C language wrappers were implemented to integrate legacy Tandem commercial lending systems with Java-based ERP modules, supporting accounts payable automation and accounts receivable processing. Guardian file permissions and role-based security were applied to restrict Enscribe modifications to authorized treasury and FX applications. Version control and structured build automation were used for consistent code deployment across development and production for trade processing systems.',
    myContribution:
      'I implemented the C language wrappers to integrate legacy Tandem commercial lending with Java-based ERP modules for AP/AR automation. I applied Guardian system file permissions and role-based security for treasury and FX applications and managed version control and build automation for Tandem commercial banking applications. I collaborated in agile sprint ceremonies on technical feasibility and design for commercial banking modernization and investigated integration failures between Tandem and SWIFT by examining Pathway network traces and ISO 8601 message format compliance.',
    outcomes: [
      'Integrated legacy Tandem lending with Java ERP for AP/AR automation.',
      'Consistent deployment across dev and production via build automation.',
      'Validated SWIFT message format compliance for correspondent banking.',
    ],
    technologies: ['Tandem NonStop', 'C', 'Java', 'Enscribe', 'Pathway', 'SWIFT', 'Guardian', 'Agile'],
    company: 'TCS – HSBC',
    period: '2019 – 2021',
  },
]

export const aboutNarrative = `I'm a Tandem Developer with six years of progressive, hands-on experience across enterprise-scale NonStop systems. My work spans financial transaction processing, payment settlement, retail point-of-sale networks, and commercial banking—environments where uptime, data integrity, and security are non-negotiable.

I specialize in TAL and C for mission-critical applications, Enscribe database design, SQL optimization, and Pathway server configuration for high-availability transaction routing. I've designed and implemented secure integration solutions using REST APIs and SWIFT messaging, connecting legacy Tandem systems with modern enterprise applications. I'm comfortable with Guardian security, role-based access control, performance tuning, and resolving complex defects in production banking and retail environments.

I've supported critical production systems during peak transaction volumes and month-end financial close cycles while maintaining data integrity and security compliance. I work within agile teams, use version control and CI/CD practices, and care about clear technical documentation and knowledge transfer.`

export const experience = [
  {
    company: 'Mastercard',
    logo: '/logos/mastercard.png',
    location: 'O Fallon, MO',
    role: 'Tandem Developer',
    startDate: 'January 2023',
    endDate: 'Present',
    passages: [
      'At Mastercard’s global payment processing operations, I designed and implemented TAL transaction processing modules on Enscribe to support real-time payment settlement at scale. The system handles millions of daily financial transactions with guaranteed consistency and recovery, while Pathway server processes provide multi-threaded transaction routing, load balancing, and message queuing to maintain five nines availability across regional processing centers.',
      'I focused on reducing payment authorization latency and increasing throughput during peak windows. That meant developing and optimizing SQL queries and data access patterns on Enscribe—refining index strategies and execution plans—and tuning Pathway processes and Guardian file configuration so we could support higher volume without adding hardware. When issues arose in production, I used dump files, trap files, and system logs to debug and resolve defects in TAL code across distributed processing environments.',
      'Security and compliance were central: I implemented platform-level controls including role-based access, encryption at rest in Enscribe files, and secure Pathway process authentication to protect cardholder data and meet payment industry standards. I also maintained version control and structured code deployment and collaborated in agile teams on code reviews, technical design, and sprint planning.',
    ],
  },
  {
    company: 'TCS – NCR Corporation',
    logo: '/logos/ncr.png',
    location: 'Atlanta, Georgia',
    role: 'Tandem Developer',
    startDate: 'October 2021',
    endDate: 'December 2022',
    passages: [
      'At NCR, I worked on retail point-of-sale and inventory reconciliation systems that process end-of-day settlement across regional store networks with guaranteed file integrity. I engineered TAL stored procedures and batch modules on Enscribe to support these workflows and configured Pathway server transaction routing so self-checkout kiosks could capture transactions and communicate in real time with ATM cash deposit and merchant payment processing during peak retail hours.',
      'To speed up nightly operations, I developed and optimized SQL access paths for Enscribe retail transaction ledgers, shortening the time for inventory count uploads and reconciliation. I also improved Pathway message queue performance for financial imaging and check processing by tuning inter-process communication buffers and process priorities. When production defects appeared in TAL compilation logic, I diagnosed and corrected them using system core files and Enscribe file corruption analysis.',
      'I designed Enscribe data structures and indexed schemas to support retail transaction history queries for fraud prevention and loss investigation, and applied Guardian file access control and role-based security so only authorized reconciliation applications could modify data. Version control and scripted deployment pipelines kept Tandem retail applications consistent across development and production store environments.',
    ],
  },
  {
    company: 'TCS – HSBC',
    logo: '/logos/hsbc.png',
    location: 'Hyderabad, India',
    role: 'Tandem Developer',
    startDate: 'December 2019',
    endDate: 'October 2021',
    passages: [
      'At HSBC, I built TAL transaction modules on Enscribe for cross-currency foreign exchange settlement and international wire transfers, supporting multi-currency cash position reconciliation across the bank’s global correspondent network. I configured Pathway server routing for commercial banking payment instruction workflows so messages could be delivered securely between domestic clearing systems and international SWIFT correspondent networks, with proper acknowledgment validation.',
      'To shorten reconciliation cycles, I optimized SQL execution plans for trade finance ledgers and letter-of-credit workflows. I also implemented C language wrappers to integrate legacy Tandem commercial lending systems with Java-based ERP modules for accounts payable and receivable automation. When production defects affected trade settlement or deposit posting, I used core memory dumps and Enscribe file analysis to resolve them and tuned Pathway IPC buffers to support high-volume retail banking deposit flows.',
      'I designed Enscribe schemas and indexed structures for commercial banking analytics used by credit risk and covenant compliance teams, and applied Guardian file permissions and role-based security so only authorized treasury and foreign exchange applications could access or modify critical position data. Version control and structured build automation ensured consistent deployment of Tandem commercial banking code across development and production.',
    ],
  },
]

export const education = [
  {
    degree: 'B. Tech (ECE)',
    school: 'Sree Vidyanikethan Engineering College (Mohan Babu University)',
    logo: '/logos/mohan-babu-university.webp',
    startDate: 'August 2016',
    endDate: 'March 2020',
  },
]

export const skillsByCategory = {
  'Programming Languages': ['TAL', 'C', 'Java', 'SQL'],
  'Database Technologies': [
    'Enscribe',
    'SQL optimization',
    'Data modeling',
    'Query execution planning',
    'Schema design',
    'Index strategy',
    'Referential integrity',
  ],
  'Tandem NonStop Platform': [
    'Guardian environment',
    'Pathway server',
    'GPC',
    'Process management',
    'System configuration',
    'File system configuration',
    'Inter-process communication',
  ],
  'Integration & APIs': [
    'REST APIs',
    'SWIFT messaging',
    'EDI standards',
    'Message queue management',
  ],
  'Development Tools': [
    'Version control',
    'Compiler utilities',
    'Debugging tools',
    'Core file analysis',
    'Dump file examination',
  ],
  'Performance Tuning': [
    'Query optimization',
    'Pathway buffer tuning',
    'Process priority management',
    'Load testing',
    'Throughput analysis',
    'Capacity analysis',
  ],
  'Security & Access Control': [
    'Role-based access control',
    'Guardian file permissions',
    'Data encryption',
    'Authentication mechanisms',
    'Access control lists',
  ],
  'Data Management': [
    'Schema design',
    'Index strategy',
    'Referential integrity',
    'Transaction ledger management',
    'Data reconciliation',
  ],
  'Testing & QA': [
    'Load testing',
    'Performance testing',
    'Code reviews',
    'Integration testing',
    'Defect debugging',
  ],
  'Agile & DevOps': [
    'Agile methodologies',
    'Sprint planning',
    'CI/CD exposure',
    'Build automation',
    'Code deployment',
  ],
}
