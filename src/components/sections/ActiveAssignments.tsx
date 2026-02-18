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
    title: "Project One",
    description:
      "A brief description of this project. What it does, the problem it solves, and the technologies used in its creation.",
    status: "ACTIVE",
    tags: ["React", "TypeScript", "Node.js"],
    link: "#",
  },
  {
    id: "MDR-002",
    codename: "DRANESVILLE",
    title: "Project Two",
    description:
      "A brief description of this project. What it does, the problem it solves, and the technologies used in its creation.",
    status: "COMPLETED",
    tags: ["Next.js", "PostgreSQL", "Tailwind"],
    link: "#",
  },
  {
    id: "MDR-003",
    codename: "TUMWATER",
    title: "Project Three",
    description:
      "A brief description of this project. What it does, the problem it solves, and the technologies used in its creation.",
    status: "ACTIVE",
    tags: ["Python", "FastAPI", "Docker"],
    link: "#",
  },
  {
    id: "MDR-004",
    codename: "LEXINGTON",
    title: "Project Four",
    description:
      "A brief description of this project. What it does, the problem it solves, and the technologies used in its creation.",
    status: "CLASSIFIED",
    tags: ["Three.js", "WebGL", "GLSL"],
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
      className="relative bg-lumon-white border border-lumon-panel p-6 md:p-8 group"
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

      <p className="text-sm text-lumon-gray leading-relaxed mb-4">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 text-[10px] font-mono tracking-wider text-lumon-gray border border-lumon-panel bg-lumon-panel/30"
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
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 classified-stamp text-lg pointer-events-none"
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
    <section id="assignments" className="bg-lumon-white py-20 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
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
