'use client'

import { Wifi, Camera, Home as HomeIcon, Building2, Network, Shield, TrendingUp, MapPin, Users, DollarSign } from 'lucide-react'

const businessModels = [
  {
    id: 1,
    title: "FTTH Installation Service",
    subtitle: "Fiber-to-the-Home Contractor",
    icon: <Wifi />,
    color: "blue",
    description: "Provide professional fiber optic installation services for residential and commercial properties in In Salah.",
    investment: "50,000 - 150,000 DZD",
    timeframe: "2-3 months",
    revenue: "200,000 - 500,000 DZD/month",
    difficulty: "Medium",
    marketSize: "Growing",
    services: [
      "FTTH installation for homes",
      "Fiber cable routing & termination",
      "ONT configuration",
      "Network testing & certification",
      "Maintenance contracts"
    ],
    steps: [
      "Register as service provider with Algerie Telecom/AT",
      "Purchase basic installation tools (fusion splicer, OTDR, cables)",
      "Build relationships with ISPs and contractors",
      "Market services to new residential developments",
      "Hire 1-2 trained technicians as demand grows"
    ]
  },
  {
    id: 2,
    title: "Security Camera System Installation",
    subtitle: "CCTV & Surveillance Solutions",
    icon: <Camera />,
    color: "green",
    description: "Install and maintain security camera systems for businesses, government buildings, and residential compounds.",
    investment: "80,000 - 200,000 DZD",
    timeframe: "1-2 months",
    revenue: "150,000 - 400,000 DZD/month",
    difficulty: "Low-Medium",
    marketSize: "High Demand",
    services: [
      "CCTV camera installation",
      "NVR/DVR setup",
      "Remote viewing configuration",
      "Cable management & structured cabling",
      "System maintenance & upgrades"
    ],
    steps: [
      "Source quality camera equipment from Algiers suppliers",
      "Create portfolio with sample installations",
      "Target local businesses, banks, and government offices",
      "Offer maintenance packages for recurring revenue",
      "Expand to access control systems"
    ]
  },
  {
    id: 3,
    title: "Smart Home Integration",
    subtitle: "Residential Network & Automation",
    icon: <HomeIcon />,
    color: "orange",
    description: "Design and install complete smart home networks with automation for high-end residential properties.",
    investment: "30,000 - 100,000 DZD",
    timeframe: "1 month",
    revenue: "100,000 - 300,000 DZD/month",
    difficulty: "Medium",
    marketSize: "Emerging",
    services: [
      "Home network design",
      "WiFi mesh system installation",
      "Smart device integration",
      "Structured cabling",
      "IoT device setup"
    ],
    steps: [
      "Partner with electronics retailers for smart devices",
      "Create demo smart home setup for showcasing",
      "Target new villa developments and luxury homes",
      "Offer consultation and design services",
      "Provide ongoing support packages"
    ]
  },
  {
    id: 4,
    title: "Business Network Infrastructure",
    subtitle: "Enterprise Cabling & IT Solutions",
    icon: <Building2 />,
    color: "purple",
    description: "Provide complete network infrastructure services for businesses, offices, and commercial buildings.",
    investment: "100,000 - 300,000 DZD",
    timeframe: "3-4 months",
    revenue: "300,000 - 800,000 DZD/month",
    difficulty: "Medium-High",
    marketSize: "Steady",
    services: [
      "Cat6/Cat7 structured cabling",
      "Rack installation & organization",
      "Fiber backbone installation",
      "Network switch configuration",
      "Documentation & labeling"
    ],
    steps: [
      "Get certified training in structured cabling standards",
      "Build relationships with construction companies",
      "Target new office buildings and renovations",
      "Offer design and consultation services",
      "Establish partnerships with IT solution providers"
    ]
  },
  {
    id: 5,
    title: "ISP Micro-Franchise",
    subtitle: "Local Internet Service Provider",
    icon: <Network />,
    color: "red",
    description: "Become a local ISP franchise providing internet services to underserved neighborhoods in In Salah.",
    investment: "500,000 - 2,000,000 DZD",
    timeframe: "6-12 months",
    revenue: "500,000 - 2,000,000 DZD/month",
    difficulty: "High",
    marketSize: "Very High",
    services: [
      "Residential internet subscriptions",
      "Business internet packages",
      "24/7 technical support",
      "Installation & maintenance",
      "WiFi equipment rental"
    ],
    steps: [
      "Research licensing requirements with ARPT",
      "Secure partnership with upstream provider (AT/Djezzy)",
      "Install core network equipment (POPs, routers)",
      "Deploy fiber/wireless infrastructure in target area",
      "Build customer service team and billing system"
    ]
  },
  {
    id: 6,
    title: "Network Maintenance & Support",
    subtitle: "Telecom Infrastructure Services",
    icon: <Shield />,
    color: "teal",
    description: "Provide ongoing maintenance, troubleshooting, and support services for existing telecom infrastructure.",
    investment: "40,000 - 100,000 DZD",
    timeframe: "1 month",
    revenue: "150,000 - 400,000 DZD/month",
    difficulty: "Low",
    marketSize: "Stable",
    services: [
      "Regular network maintenance",
      "Fiber optic repairs",
      "Camera system troubleshooting",
      "Network optimization",
      "Emergency repair services"
    ],
    steps: [
      "Build client base from installation services",
      "Offer monthly maintenance contracts",
      "Provide 24/7 emergency support at premium rates",
      "Establish relationships with property managers",
      "Create service packages for different customer types"
    ]
  }
]

const regionalAdvantages = [
  {
    icon: <MapPin />,
    title: "Strategic Location",
    description: "In Salah is a growing administrative hub with increasing demand for modern telecommunications infrastructure."
  },
  {
    icon: <Users />,
    title: "Limited Competition",
    description: "Fewer specialized telecom service providers in the region compared to northern Algeria, creating opportunities."
  },
  {
    icon: <TrendingUp />,
    title: "Government Investment",
    description: "Ongoing government infrastructure projects and digital transformation initiatives in southern regions."
  },
  {
    icon: <DollarSign />,
    title: "Multiple Revenue Streams",
    description: "Combine installation, maintenance, and consultation services for diversified income."
  }
]

export default function Home() {
  return (
    <div className="container">
      <div className="header">
        <h1>Telecom Business Opportunities</h1>
        <p>Practical business models for In Salah, Algeria</p>
      </div>

      <div className="region-info">
        <h2>Why In Salah is Perfect for Telecom Business</h2>
        <div className="info-grid">
          {regionalAdvantages.map((advantage, index) => (
            <div key={index} className="info-item">
              <div className="info-icon">
                {advantage.icon}
              </div>
              <div className="info-content">
                <h3>{advantage.title}</h3>
                <p>{advantage.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="business-grid">
        {businessModels.map((business) => (
          <div key={business.id} className="business-card">
            <div className="card-header">
              <div className={`icon ${business.color}`}>
                {business.icon}
              </div>
              <div className="card-title">
                <h2>{business.title}</h2>
                <div className="subtitle">{business.subtitle}</div>
              </div>
            </div>

            <div className="card-content">
              <p>{business.description}</p>

              <div className="details">
                <div className="detail-item">
                  <span className="detail-label">💰 Initial Investment:</span>
                  <span className="detail-value">{business.investment}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">⏱️ Time to Start:</span>
                  <span className="detail-value">{business.timeframe}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">📈 Potential Revenue:</span>
                  <span className="detail-value">{business.revenue}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">🎯 Difficulty:</span>
                  <span className="detail-value">{business.difficulty}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">📊 Market Size:</span>
                  <span className="detail-value">{business.marketSize}</span>
                </div>
              </div>

              <div className="tag-list">
                {business.services.map((service, index) => (
                  <span key={index} className="tag">{service}</span>
                ))}
              </div>

              <div className="steps">
                <h3>Getting Started:</h3>
                <ol>
                  {business.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="cta-section">
        <h2>Ready to Start Your Telecom Business?</h2>
        <p>Leverage your FTTH and camera installation expertise to build a profitable business in In Salah</p>
        <div className="cta-buttons">
          <button className="btn btn-primary" onClick={() => window.print()}>
            Print This Guide
          </button>
          <button className="btn btn-secondary" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            Back to Top
          </button>
        </div>
      </div>
    </div>
  )
}
