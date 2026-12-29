type WorkHistoryItem = {
  startTime: string
  endTime: string
  company: string
  title: string
  description: string
}

export const workHistory: WorkHistoryItem[] = [
  {
    startTime: "2025",
    endTime: "present",
    company: "Ramp",
    title: "Staff Software Engineer",
    description:
      "I lead web frontend development for the AP Coworker agents in Ramp Bill Pay. My work includes LLM-powered OCR to reduce manual data entry and automatic matching of purchase order line items to bills using LLMs. I helped build an agent that recommends approvals based on policies that learn over time, helping users automate bill creation, and an inbox agent that automatically processes bills, invoices, vendor credits, and supporting documents directly into Ramp.",
  },
  {
    startTime: "2024",
    endTime: "2025",
    company: "Jolt AI",
    title: "Principal Software Engineer",
    description:
      "I helped build the Jolt platform across the stack using Remix, React, Node.js, and NestJS. Jolt is an AI coding tool that turns a coding task into an editable, file-by-file plan for review, then writes the resulting code to a Git branch or local files. Ramp acquired Jolt in late 2025.",
  },
  {
    startTime: "2022",
    endTime: "2024",
    company: "Formidable",
    title: "CTO",
    description:
      "I led the engineering, design, and product delivery organization and managed the engineering leadership team at Formidable, a global design, product, and engineering agency. The agency’s team of over 80 employees served clients including Puma, Starbucks, Walmart, The Atlantic, and TechStyle. I helped lead the company through its acquisition by NearForm in 2023.",
  },
  {
    startTime: "2020",
    endTime: "2022",
    company: "Formidable",
    title: "Director of Engineering",
    description:
      "I managed client projects and a team of engineering managers focused on mobile and web applications. I worked with our business development team on sales, staffing, and client success.",
  },
  {
    startTime: "2016",
    endTime: "2020",
    company: "Formidable",
    title: "Principal Software Engineer & Manager",
    description:
      "I led a team of developers, hired and onboarded new team members, and worked on several mobile and web projects using React, Node.js, and GraphQL.",
  },
  {
    startTime: "2015",
    endTime: "2016",
    company: "Modus Create",
    title: "Senior Software Engineer",
    description:
      "I led frontend development on several lab projects for Marriott. I also helped rewrite a regional product site for Uniqlo using server-rendered React.",
  },
  {
    startTime: "2010",
    endTime: "2015",
    company: "Object Systems Group",
    title: "Software Engineer",
    description:
      "I consulted on the Barclaycard Bespoke Offers iOS app, working with UIKit and Objective-C. My work included sprint planning, app architecture, feature development, and collaborating with product owners on design and user experience.",
  },
  {
    startTime: "2008",
    endTime: "2010",
    company: "Las Vegas Gaming, Inc.",
    title: "Software Engineer",
    description:
      "I helped build a macOS slot machine entertainment portal using Cocoa and Objective-C, co-designing the interface and contributing to unit testing.",
  },
]
