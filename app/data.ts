type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  id: string
}

type Certifications = {
  company: string
  title: string
  dateIssued: string
  link: string
}

type Projects = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'EBANX',
    title: 'mid level cloud operations and platform analyst',
    start: 'dez/2024',
    end: 'Present',
    id: 'work1',
  },
  {
    company: 'Paraná Banco',
    title: 'devops engineer, from intern to mid level',
    start: 'jun/2021',
    end: 'nov/2024',
    id: 'work2',
  },
]

export const CERTIFICATIONS: Certifications[] = [
  {
    company: 'AWS',
    title: 'aws solutions architect professional',
    dateIssued: 'nov/16, 2026 - nov/16, 2029',
    link: 'https://www.credly.com/badges/1d80bccb-50f8-4b6b-820a-04eac8e6ce3c',
  },
  {
    company: 'AWS',
    title: 'aws solutions architect associate',
    dateIssued: 'sep/06, 2025',
    link: 'https://www.credly.com/badges/fcd37821-3a19-483e-a981-9ee3ad265061',
  },
  {
    company: 'AWS',
    title: 'aws cloud practitioner',
    dateIssued: 'oct/25, 2024',
    link: 'https://www.credly.com/badges/e343268b-baec-48c1-aa56-802f64b4d050',
  },
  {
    company: 'azure',
    title: 'AZ-900',
    dateIssued: 'jan/15, 2022',
    link: 'https://www.credly.com/badges/42889918-8b2a-4513-9a94-1514f4192d04',
  },
]

export const PROJECTS: Projects[] = [
  {
    title: 'team buddy',
    description: 'a dependency-free reference for a chat bot that orchestrates a markdown knowledge vault, an infrastructure investigation agent and a coding agent. living docs, cited answers, idempotent alert handling and bounded tools, at close to zero cost',
    link: 'https://github.com/tainagotgithub/team-buddy',
    uid: 'blog-5',
  },
  {
    title: 'vibe apps platform',
    description: 'a self-service platform on GKE where a coding agent publishes apps on its own through MCP, and a policy, not a person reviewing PRs, decides what can ship. combines Terraform, Config Sync (pull-based GitOps), admission policies, per-app namespaces with quota and default-deny networking, and a shared gateway with authentication at the edge',
    link: 'https://github.com/tainagotgithub/vibe-apps-platform',
    uid: 'blog-6',
  },
  {
    title: 'sre starter course',
    description: 'an end-to-end SRE project focused on system reliability. combines chaos injection (latency/failure simulation) with real-time monitoring to validate error budgets, performance bottlenecks, and graceful degradation',
    link: 'https://github.com/tainagotgithub/sre-course',
    uid: 'blog-1',
  },
  {
    title: 'google kubernetes service project',
    description: 'GKE platform managed via GitOps. combines Terraform for infrastructure provisioning with Anthos Config Sync (Kustomize) for continuous delivery and multitenant management of cluster configurations, RBAC, and observability',
    link: 'https://github.com/tainagotgithub/gke-project',
    uid: 'blog-2',
  },
  {
    title: 'backstage - proof of concept',
    description: 'features full monorepo setup with modern backend system, custom scaffolder templates for standardized repository creation, and complete infrastructure as code for scalable deployment on AWS ECS',
    link: 'https://github.com/tainagotgithub/backstage',
    uid: 'blog-3',
  },
  {
    title: 'ai-native incident lifecycle',
    description: 'a look into combining SRE fundamentals with the AWS DevOps Agent to automate triage and context-gathering during high-urgency pages',
    link: 'https://medium.com/@bedtaina/waking-up-less-rethinking-our-alerting-and-piloting-an-ai-native-incident-lifecycle-f6bf01326097?sharedUserId=bedtaina',
    uid: 'blog-4',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/tainagotgithub',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/taina-bedim-puja',
  },
  {
    label: 'Medium',
    link: 'https://medium.com/@bedtaina',
  }
]

export const EMAIL = 'bedtaina@gmail.com'
