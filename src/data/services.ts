export type Service = {
  id: string
  title: string
  tagline: string
  overview: string
  items: string[]
  image: string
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
    title: 'Project & Cost Management',
    tagline: 'Integrated consultancy for efficient, cost-effective delivery',
    overview:
      'We provide a dedicated and structured Project Management Consultancy (PMC) organization with a proven operational framework designed to deliver efficient, integrated, and cost-effective project solutions. Our experienced team supports clients throughout the entire project lifecycle — from concept development and feasibility studies, through FEED and detailed engineering, to procurement and construction management, commissioning, start-up, and project close-out.',
    items: [
      'Project planning and scheduling',
      'Scope and change management',
      'Risk identification and mitigation',
      'Stakeholder coordination and communication',
      'Contract administration and management',
      'Cost estimation and budgeting',
      'Cost planning and benchmarking',
      'Value engineering and cost optimization',
      'Cost control and tracking',
      'Lifecycle cost analysis',
      'Performance monitoring and reporting',
      'Project controls and governance',
    ],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80',
  },
  {
    id: 'cost-estimating',
    title: 'Cost Estimating',
    tagline: 'Strategic, data-driven estimates backed by 100+ years of expertise',
    overview:
      'Accurate cost estimation is an essential parameter to successful project delivery. At Frayzah Services, we provide strategic, data-driven estimating solutions that enable informed decision-making, effective budgeting, and enhanced project performance throughout the entire project lifecycle. Backed by a team of estimating professionals with over 100 years of combined industry experience, we combine technical expertise, practical industry knowledge, and proven methodologies.',
    items: [
      'Process development and documentation',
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
    id: 'risk-analysis',
    title: 'Quantitative Risk Analysis',
    tagline: 'Data-driven understanding of cost and schedule uncertainty',
    overview:
      'Our Quantitative Risk Analysis services provide clients with a data-driven understanding of the potential impact of uncertainty on project cost and schedule outcomes. Using industry-leading risk modelling techniques and Monte Carlo simulation, we quantify the probability of achieving project objectives, enabling informed decision-making, realistic contingency planning, and improved project confidence.',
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
]

export function getService(id: string | undefined) {
  return services.find((s) => s.id === id)
}