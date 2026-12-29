import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { SearchIcon, BuildIcon, TrendIcon, TruckIcon, CloudIcon, DatabaseIcon, RestaurantIcon, FilmIcon, CarFrontIcon, BrainIcon, GlobeIcon, PaletteIcon } from "./Icons";

type Project = {
  name: string;
  description: string;
  tech: string[];
  category: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: string;
  github?: string;
  demo?: string;
};

import React from "react";

const projects: Project[] = [
  {
    name: "RAG Regulatory Search System",
    description:
      "Built a Retrieval-Augmented Generation system for fast regulatory text search and legal information retrieval, enabling data-driven policy making at a national transport regulator.",
    tech: ["Python", "LlamaIndex", "NLP", "RAG", "SQL"],
    category: "AI / Data",
    icon: SearchIcon,
    color: "#6c63ff",
    github: "https://github.com/Al-Karid/arti-rag",
  },
  {
    name: "Internal Business Automation Platform",
    description:
      "Developed internal applications for mission management, inventory tracking, and reporting dashboards with automated data processing workflows.",
    tech: ["Nuxt.js", "Next.js", "Python", "Docker", "Power BI", "Linux"],
    category: "Full-Stack",
    icon: BuildIcon,
    color: "#43e97b",
  },
  {
    name: "Stock Market Tracking Application",
    description:
      "Mobile application for stock market monitoring backed by AWS, with automated market data scraping and processing pipelines.",
    tech: ["React Native", "Python", "AWS SAM", "Google Cloud Console"],
    category: "Mobile / Cloud",
    icon: TrendIcon,
    color: "#ff6584",
    github: "https://github.com/Al-Karid/stocks-mobile",
  },
  {
    name: "Heavy Cargo Delivery Platform",
    description:
      "Mobile platform connecting customers with heavy cargo delivery providers, with scalable backend services and deployment architecture.",
    tech: ["React Native", "Supabase", "Google Cloud Console", "Twilio SMS API", "Google Play Console"],
    category: "Mobile",
    icon: TruckIcon,
    color: "#ffc83c",
  },
  {
    name: "AWS Cloud Deployment & Automation Platform",
    description:
      "Deployed applications on AWS with VPC setup, user provisioning, API deployment, and automated task scheduling in cloud environments.",
    tech: ["AWS (EC2, VPC, IAM, Lambda)", "Docker", "Python", "API Deployment", "Linux"],
    category: "Cloud / DevOps",
    icon: CloudIcon,
    color: "#6c63ff",
  },
  {
    name: "Regulated Data Extraction System",
    description:
      "System to collect and centralize data from regulated entities with automated ETL pipelines for data ingestion, transformation, and consolidation.",
    tech: ["C#", "Python", "ETL Pipelines", "APIs", "Data Processing"],
    category: "Data Engineering",
    icon: DatabaseIcon,
    color: "#43e97b",
  },
  {
    name: "Restaurant Ordering Management App",
    description:
      "Mobile restaurant ordering and management application with cloud-hosted backend services, order tracking, and business management functionalities.",
    tech: ["React Native", "Supabase", "Google Cloud Console", "Google Play Console"],
    category: "Mobile",
    icon: RestaurantIcon,
    color: "#ff6584",
  },
  {
    name: "Movie Recommendation System",
    description:
      "Movie recommendation système with ergonomic UI using content-based and collaborative filtering algorithms.",
    tech: ["Python", "JQuery", "Recommendation Algorithms"],
    category: "AI / Web",
    icon: FilmIcon,
    color: "#ffc83c",
    github: "https://github.com/Al-Karid/recomsys",
  },
  {
    name: "Taxi Driver Mobile Application",
    description:
      "Personal taxi driver mobile app with real-time internet-based Twilio calling functionality for ride management, customer communication, and seamless connectivity.",
    tech: ["React Native", "Twilio", "Node.js", "Firebase","Supabase"],
    category: "Mobile",
    icon: CarFrontIcon,
    color: "#ff6584",
    github: "https://github.com/Al-Karid/taximan-driver",
  },
  {
    name: "WABA Data Lakehouse",
    description:
      "Multi-country banking & insurance data lakehouse (Artefact Data Engineer challenge): batch and streaming ingestion with Spark, Iceberg, Trino, Kafka, NiFi and Airflow, Superset dashboards, Keycloak role-based governance and a Kubernetes/Helm deployment.",
    tech: ["Python", "Apache Spark", "Apache Iceberg", "Trino", "Kafka", "NiFi", "Airflow", "MinIO", "Docker", "Kubernetes"],
    category: "Data Engineering",
    icon: DatabaseIcon,
    color: "#6c63ff",
    github: "https://github.com/Al-Karid/waba-data-lakehouse",
  },
  {
    name: "Mobile Agent Studio",
    description:
      "Mobile cockpit that drives a coding agent from the phone: an Expo app sends a prompt to a Next.js + SQLite orchestrator, which runs the agent and opens the generated app in Expo Go.",
    tech: ["Expo", "React Native", "Next.js", "TypeScript", "SQLite", "SSE"],
    category: "AI / Mobile",
    icon: BrainIcon,
    color: "#43e97b",
    github: "https://github.com/Al-Karid/mobile-agent-studio",
  },
  {
    name: "ArtiGPT Chat Interface",
    description:
      "Nuxt 3 chat interface for an LLM assistant: conversation view, Pinia state, and a SQLite database through Sequelize.",
    tech: ["Nuxt 3", "Vue", "Pinia", "Sequelize", "SQLite", "Tailwind CSS"],
    category: "AI / Web",
    icon: BrainIcon,
    color: "#ff6584",
    github: "https://github.com/Al-Karid/artigpt-ui",
  },
  {
    name: "Delivroom — Delivery Platform",
    description:
      "Delivery platform with a Next.js landing page (Play Store / App Store links, features, contact) and an Expo/React Native app for partners, users and vehicles backed by Supabase.",
    tech: ["Next.js", "Expo", "React Native", "TypeScript", "Supabase"],
    category: "Mobile / Web",
    icon: TruckIcon,
    color: "#ffc83c",
    github: "https://github.com/Al-Karid/delivroom-dila",
  },
  {
    name: "Dahion Concepts — E-commerce Storefront",
    description:
      "Nuxt 3 storefront for an Abidjan fashion brand (monochrome T-shirts and premium jeans): category and product pages backed by AWS DynamoDB.",
    tech: ["Nuxt 3", "Vue", "TypeScript", "AWS DynamoDB", "Tailwind CSS"],
    category: "Web",
    icon: PaletteIcon,
    color: "#43e97b",
    github: "https://github.com/Al-Karid/bbn-dropship",
  },
  {
    name: "Revalys Data Services Website",
    description:
      "Corporate website for a data, BI and AI consulting firm: static HTML/CSS pages for services, about, contact and legal notices.",
    tech: ["HTML", "CSS", "JavaScript"],
    category: "Web",
    icon: GlobeIcon,
    color: "#6c63ff",
    github: "https://github.com/Al-Karid/revalys-web",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-[#6c63ff] text-sm font-semibold uppercase tracking-widest mb-3">Portfolio</p>
        <h2 className="section-title text-white">Projects</h2>
        <div className="section-divider w-24 mt-4 mx-auto" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p, i) => (
          <div key={i} className="card p-6 flex flex-col gap-3 group">
            {/* Icon & category */}
            <div className="flex items-center justify-between">
              <p.icon className="w-8 h-8" style={{ color: p.color }} />
              <span
                className="text-xs font-medium px-2.5 py-0.5 rounded-full"
                style={{
                  background: `${p.color}15`,
                  color: p.color,
                  border: `1px solid ${p.color}30`,
                }}
              >
                {p.category}
              </span>
            </div>

            {/* Name & description */}
            <h3 className="text-white font-semibold text-base leading-snug group-hover:text-[#a8a4ff] transition-colors">
              {p.name}
            </h3>
            <p className="text-[#8888aa] text-sm leading-relaxed flex-1">{p.description}</p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-1.5 mt-auto pt-2 border-t border-white/5">
              {p.tech.map((t) => (
                <span key={t} className="text-xs px-2 py-0.5 rounded bg-white/5 text-[#8888aa]">
                  {t}
                </span>
              ))}
            </div>

            {/* Links */}
            {(p.github || p.demo) && (
              <div className="flex gap-2 pt-2">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-white/10 text-[#8888aa] hover:border-[#6c63ff]/50 hover:text-[#a8a4ff] transition-all"
                  >
                    <FaGithub className="w-3.5 h-3.5" />
                    Code
                  </a>
                )}
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-white/10 text-[#8888aa] hover:border-[#43e97b]/50 hover:text-[#43e97b] transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Demo
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
