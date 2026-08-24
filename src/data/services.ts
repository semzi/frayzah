export type Service = {
  id: string
  title: string
  tagline: string
  overview: string
  items: string[]
  image: string
  children?: Service[]
}

export const services: Service[] = [
  {
    id: 'engineering',
    title: 'Engineering',
    tagline: 'Comprehensive engineering solutions for the oil and gas industry',
    overview:
      'We deliver comprehensive engineering solutions tailored to the demands of the oil and gas industry. From concept development and feasibility studies to detailed design and execution support, our team ensures efficient, safe, and cost-effective project delivery. Our multidisciplinary engineers bring precision and rigor to every engagement, supporting clients from early concept through to successful execution.',
    items: [
      'Conceptual design and feasibility studies',
      'Front-End Engineering Design (FEED)',
      'Detailed engineering design',
      'Process and mechanical engineering',
      'Process safety services',
      'Electrical and instrumentation engineering',
      'Project engineering support',
      'Asset integrity and performance optimization',
    ],
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=1200&q=80',
  },
  {
    id: 'procurement',
    title: 'Procurement',
    tagline: 'Timely, cost-efficient sourcing with unwavering quality',
    overview:
      'Our procurement services ensure the timely and cost-efficient sourcing of high-quality materials, equipment, and services. We manage the entire procurement lifecycle with a focus on quality, transparency, and value delivery — reducing risk, optimizing costs, and keeping your project on schedule.',
    items: [
      'Vendor identification and prequalification',
      'Strategic sourcing and supplier management',
      'Tendering and bid evaluation',
      'Contract negotiation and administration',
      'Expediting and logistics coordination',
      'Quality assurance and inspection',
      'Materials management and delivery tracking',
    ],
    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=1200&q=80',
  },
  {
    id: 'construction',
    title: 'Construction',
    tagline: 'End-to-end construction management, delivered safely',
    overview:
      'We provide end-to-end construction management services, helping to deliver projects safely, on schedule, and within budget. With a strong focus on quality, safety, and efficiency, our experienced teams manage all phases of construction — from site preparation to installation and commissioning, ensuring seamless execution and adherence to industry standards.',
    items: [
      'Pipeline and piping installation',
      'Mechanical, Electrical and Instrumentation Installation',
      'Civil and Structural installation',
      'Pre-commissioning and commissioning support',
      'Quality control and assurance',
      'Health, safety, and environmental (HSE) management',
      'Maintenance and shutdown support',
    ],
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1200&q=80',
  },
  {
    id: 'project-cost',
    title: 'Project & Cost Management Consultancy',
    tagline: 'Integrated consultancy for efficient, cost-effective delivery',
    overview:
      'We provide a dedicated and structured Project Management Consultancy (PMC) organization with a proven operational framework designed to deliver efficient, integrated, and cost-effective project solutions. Our experienced team supports clients throughout the entire project lifecycle — from concept development and feasibility studies, through FEED and detailed engineering, to procurement and construction management, commissioning, start-up, and project close-out.',
    items: [],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
    children: [
      {
        id: 'project-management',
        title: 'Project Management Consultancy',
        tagline: 'Structured project management for successful delivery',
        overview:
          'We provide a dedicated and structured Project Management Consultancy (PMC) organization with a proven operational framework designed to deliver efficient, integrated, and cost-effective project solutions. Our experienced team supports clients throughout the entire project lifecycle — from concept development and feasibility studies, through FEED and detailed engineering, to procurement and construction management, commissioning, start-up, and project close-out. Our approach combines proven methodologies, strong governance, and effective coordination to keep projects on schedule, within scope, and aligned with client objectives.',
        items: [
          'Project planning and scheduling',
          'Scope and change management',
          'Risk identification and mitigation',
          'Stakeholder coordination and communication',
          'Contract administration and management',
          'Performance monitoring and reporting',
          'Project controls and governance',
          'Commissioning and close-out management',
        ],
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
      },
      {
        id: 'cost-management',
        title: 'Cost Management / Cost Engineering Consultancy',
        tagline: 'Maximizing value with financial control throughout the project lifecycle',
        overview:
          'Our cost management and cost engineering services are focused on maximizing value while maintaining financial control throughout the project lifecycle. We apply industry best practices and analytical tools to ensure accurate forecasting, cost efficiency, and informed decision-making.',
        items: [],
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
        children: [
          {
            id: 'cost-estimating',
            title: 'Cost Estimating',
            tagline: 'Strategic, data-driven estimates backed by 100+ years of expertise',
            overview:
              'Accurate cost estimation is an essential parameter to successful project delivery. At Frayzah Services, we provide strategic, data-driven estimating solutions that enable informed decision-making, effective budgeting, and enhanced project performance throughout the entire project lifecycle. Backed by a team of estimating professionals with over 100 years of combined industry experience, we combine technical expertise, practical industry knowledge, and proven methodologies to deliver reliable cost estimates that improve cost control, minimize risk, and support successful project execution from concept to closeout.',
            items: [
              'Process development and process documentation',
              'Third-party cost estimating services',
              'Scope development and Quantity Takeoff',
              'Conceptual to detailed estimates',
              'Decommissioning estimates',
              'Estimate assurance and validation',
              'Capacity development and AACE certification training',
              'Manpower sourcing',
            ],
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
          },
          {
            id: 'project-controls',
            title: 'Project Controls',
            tagline: 'Timely, accurate, and actionable project information',
            overview:
              'Effective project delivery depends on timely, accurate, and actionable project information. Our Project Controls services provide the structure, processes, and performance insights needed to keep projects on schedule, within budget, and aligned with strategic objectives. We integrate cost, schedule, progress, risk, and performance management to provide a comprehensive view of project health throughout the project lifecycle. By applying industry best practices and proven methodologies, we enable informed decision-making, early identification of potential issues, and proactive implementation of corrective actions.',
            items: [
              'Project Planning and Scheduling',
              'Schedule Development and Control',
              'Cost Planning, Monitoring and Control',
              'Earned Value Management (EVM)',
              'Progress Measurement and Performance Reporting',
              'Change and Management of Change (MoC) Control',
              'Project Forecasting and Trend Analysis',
              'Project Controls Systems and Process Development',
              'Dashboard Development and KPI Reporting',
              'Project Controls Audits and Assurance',
            ],
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
          },
          {
            id: 'risk-analysis',
            title: 'Quantitative Risk Analysis',
            tagline: 'Data-driven understanding of cost and schedule uncertainty',
            overview:
              'Our Quantitative Risk Analysis services provide clients with a data-driven understanding of the potential impact of uncertainty on project cost and schedule outcomes. Using industry-leading risk modelling techniques and Monte Carlo simulation, we quantify the probability of achieving project objectives, enabling informed decision-making, realistic contingency planning, and improved project confidence. We offer tailored risk modelling solutions with the capability to perform both Quantitative Schedule and Cost Risk Analysis (QSCRA). Our flexible delivery model allows us to support clients on individual projects or specific work packages, as well as provide ongoing risk analysis services on a call-off basis to meet evolving project needs, including short-notice requests.',
            items: [
              'Independent Risk Analysis and Assurance',
              'Risk identification workshop',
              'Risk register development',
              'Quantitative Schedule Risk Analysis (QSRA)',
              'Quantitative Cost Risk Analysis (QCRA)',
              'Cost and Schedule Contingency Assessment',
              'Confidence Level (P-Value) Analysis',
              'Integrated Cost and Schedule Risk Modelling',
              'Risk-Based Forecasting and Decision Support',
            ],
            image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
          },
        ],
      },
    ],
  },
  {
    id: 'human-capacity-development',
    title: 'Human Capacity Development',
    tagline: 'Developing capable, confident and highly skilled people',
    overview:
      "At Frayzah Services Limited, we believe that sustainable business and project success starts with developing capable, confident and highly skilled people. Our Human Capacity Development services are designed to equip individuals and organizations with the knowledge, practical skills and professional mindset required to perform effectively in today's demanding project environment. We provide tailored training and mentoring programs designed around the specific needs of our clients. Our approach combines technical knowledge with practical application, enabling participants to translate learning directly into their day-to-day roles and responsibilities. Our goal is simple: to develop people who can confidently apply their knowledge, make better decisions and deliver greater value to their organizations.",
    items: [],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80',
    children: [
      {
        id: 'training-services',
        title: 'Training Services',
        tagline: 'Tailored training across professional and technical disciplines',
        overview:
          'Our training programs cover a range of professional and technical disciplines. We can deliver bespoke in-house training, classroom-based programs, workshops and practical learning sessions, incorporating real-world case studies, scenarios and exercises to maximize participant engagement and knowledge retention.',
        items: [
          'Project & Risk Management',
          'Cost Engineering & Project Controls',
          'Cost Estimating',
          'Contract & Commercial Management',
          'Leadership & Professional Development',
          'Tendering & Bid Management',
        ],
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80',
      },
      {
        id: 'mentoring-professional-development',
        title: 'Mentoring & Professional Development',
        tagline: 'Structured guidance to grow careers and professional capability',
        overview:
          'Our mentoring services provide professionals with structured guidance, knowledge sharing and practical support to help them develop their careers and achieve their professional goals. Through one-to-one or group mentoring, we support individuals in the areas below.',
        items: [
          'Career planning and professional development',
          'Developing technical and commercial competencies',
          'Transitioning into project management and project controls roles',
          'Building confidence in professional decision-making',
          'Preparing for professional certifications and examinations',
          'Applying industry best practices in the workplace',
          'Developing leadership and stakeholder management skills',
        ],
        image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1200&q=80',
      },
    ],
  },
]

export function getService(id: string | undefined): Service | undefined {
  for (const service of services) {
    if (service.id === id) return service
    if (service.children) {
      for (const child of service.children) {
        if (child.id === id) return child
        if (child.children) {
          for (const grandchild of child.children) {
            if (grandchild.id === id) return grandchild
          }
        }
      }
    }
  }
  return undefined
}

export function findParentService(childId: string): Service | undefined {
  for (const service of services) {
    if (service.children) {
      for (const child of service.children) {
        if (child.id === childId) return service
        if (child.children) {
          for (const grandchild of child.children) {
            if (grandchild.id === childId) return child
          }
        }
      }
    }
  }
  return undefined
}

export function getAllFlatServices(): Service[] {
  const result: Service[] = []
  function collect(list: Service[]) {
    for (const s of list) {
      result.push(s)
      if (s.children) collect(s.children)
    }
  }
  collect(services)
  return result
}
