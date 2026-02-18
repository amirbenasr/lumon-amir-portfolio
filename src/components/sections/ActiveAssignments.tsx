"use client";

import { motion } from "framer-motion";

interface Project {
  id: string;
  codename: string;
  title: string;
  description: string;
  status: "ACTIVE" | "COMPLETED" | "CLASSIFIED";
  tags: string[];
  link?: string;
}

const PROJECTS: Project[] = [
  {
    id: "MDR-001",
    codename: "COLD HARBOR",
    title: "Caseblink — Senior Software Engineer",
    description:
      "Engineered a high-performance table classifier that served as a core product differentiator, directly contributing to the startup securing $2M in funding. Reduced technical debt by 30\u201340% through rigorous coding standards and TDD. Collaborated with Product, Legal, and AI teams to translate complex regulatory requirements into scalable full-stack features.",
    status: "ACTIVE",
    tags: ["React", "Python", "TDD", "PostgreSQL"],
  },
  {
    id: "MDR-002",
    codename: "DRANESVILLE",
    title: "Dragonchain — Full-Stack Developer",
    description:
      "Spearheaded the development of complex web applications using React and Node.js, delivering high-concurrency features for cross-functional teams. Architected and optimized RESTful APIs and accelerated delivery speed by implementing automated CI/CD pipelines using Travis and S3.",
    status: "COMPLETED",
    tags: ["React", "Node.js", "REST APIs", "CI/CD"],
  },
  {
    id: "MDR-003",
    codename: "TUMWATER",
    title: "Linkia — React Developer",
    description:
      "Developed complex user interfaces using React and Redux, prioritizing performance and high-usability standards. Conducted code reviews and provided technical guidance to junior developers. Collaborated with designers and product managers to deliver with 100% technical accuracy.",
    status: "COMPLETED",
    tags: ["React", "Redux", "Code Review"],
  },
  {
    id: "MDR-004",
    codename: "LEXINGTON",
    title: "Siniway — Full-Stack Developer",
    description:
      "Integrated third-party APIs to enhance application functionality across React and Angular projects. Implemented automated testing processes that significantly improved application quality and deployment confidence.",
    status: "CLASSIFIED",
    tags: ["React", "Angular", "APIs", "Testing"],
  },
];

function StatusBadge({ status }: { status: Project["status"] }) {
  const colors = {
    ACTIVE: "bg-lumon-green/20 text-lumon-green border-lumon-green/30",
    COMPLETED: "bg-lumon-blue/20 text-lumon-blue border-lumon-blue/30",
    CLASSIFIED: "bg-lumon-red/20 text-lumon-red border-lumon-red/30",
  };

  return (
    <span
      className={`px-2 py-0.5 text-[10px] font-mono tracking-widest border ${colors[status]}`}
    >
      {status}
    </span>
  );
}

function ProjectDossier({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      className="relative bg-white border border-lumon-panel/80 p-6 md:p-8 group shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_2px_6px_rgba(0,0,0,0.08),0_12px_32px_rgba(0,0,0,0.06)] transition-shadow duration-300"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Dossier header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="font-mono text-[10px] tracking-[4px] text-lumon-gray mb-1">
            FILE NO. {project.id}
          </p>
          <p className="font-mono text-[10px] tracking-[3px] text-lumon-gray/60">
            CODENAME: {project.codename}
          </p>
        </div>
        <StatusBadge status={project.status} />
      </div>

      {/* Divider */}
      <div className="w-full h-[1px] bg-lumon-panel mb-4" />

      {/* Content */}
      <h3 className="text-lg font-light text-lumon-dark mb-3 tracking-wide">
        {project.title}
      </h3>

      <p className="text-sm text-lumon-gray leading-relaxed mb-5">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 text-[10px] font-mono tracking-wider text-lumon-gray border border-lumon-panel bg-lumon-panel/30"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Link */}
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-mono text-xs tracking-[3px] text-lumon-green hover:text-lumon-green-dim transition-colors uppercase"
        >
          View Assignment &rarr;
        </a>
      )}

      {/* Classified stamp overlay */}
      {project.status === "CLASSIFIED" && (
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 classified-stamp text-xl pointer-events-none"
          initial={{ scale: 3, opacity: 0, rotate: -15 }}
          whileInView={{ scale: 1, opacity: 0.7, rotate: -15 }}
          transition={{ duration: 0.4, delay: index * 0.15 + 0.3 }}
          viewport={{ once: true }}
        >
          CLASSIFIED
        </motion.div>
      )}
    </motion.div>
  );
}

export default function ActiveAssignments() {
  return (
    <section id="assignments" className="bg-lumon-panel/40 py-20 md:py-32 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-[10px] tracking-[6px] text-lumon-gray/60 uppercase mb-3">
            Macrodata Refinement Division
          </p>
          <h2 className="text-3xl md:text-4xl font-light text-lumon-dark tracking-wide">
            Active Assignments
          </h2>
          <div className="w-16 h-[1px] bg-lumon-green mx-auto mt-6" />
        </motion.div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectDossier key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
