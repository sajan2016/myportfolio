export type ArchitectureShowcaseItem = {
  id: string;
  company: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const architectureShowcase: ArchitectureShowcaseItem[] = [
  {
    id: "amazon",
    company: "Amazon",
    src: "/images/amazon.webp",
    alt: "Amazon system architecture diagram showing web, mobile, and partner clients flowing through Route 53, CloudFront, and a load balancer into ECS/EKS microservices, then DynamoDB, RDS, S3, and ElastiCache",
    width: 805,
    height: 502,
  },
  {
    id: "atlassian",
    company: "Atlassian",
    src: "/images/atlasian.webp",
    alt: "Atlassian system architecture diagram showing users reaching Jira, Confluence, Bitbucket, and auth services through a CDN and load balancer, backed by PostgreSQL, S3, ElastiCache, and OpenSearch",
    width: 509,
    height: 460,
  },
  {
    id: "whatsapp",
    company: "WhatsApp",
    src: "/images/whatsapp.webp",
    alt: "WhatsApp system architecture diagram showing Android, iOS, and web clients connecting through a load balancer to messaging, presence, media, and notification services with distributed storage and cache",
    width: 694,
    height: 502,
  },
  {
    id: "youtube",
    company: "YouTube",
    src: "/images/youtube.webp",
    alt: "YouTube system architecture diagram showing content upload, video processing, recommendation, search, metadata, and global CDN delivery",
    width: 489,
    height: 460,
  },
  {
    id: "uber",
    company: "Uber",
    src: "/images/uber.webp",
    alt: "Uber system architecture diagram showing rider, driver, and partner apps connecting through an API gateway to trip, matching, pricing, payment, and maps services",
    width: 500,
    height: 460,
  },
];
