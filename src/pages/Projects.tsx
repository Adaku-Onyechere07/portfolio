import type { JSX } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';

const Projects = (): JSX.Element => {
  return (
    <div className="min-h-screen bg-black px-[8%] py-[60px] text-white max-[960px]:px-[5%]">
      <Link
        to="/"
        className="mb-[40px] inline-block text-[14px] text-[#ababab] no-underline transition-colors duration-300 hover:text-brand"
      >
        ← Back to Home
      </Link>

      <h1 className="mb-[50px] text-[clamp(28px,4vw,40px)] font-semibold text-white">
        My Projects
      </h1>

      <div className="flex flex-col gap-[50px]">
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
            className="flex flex-col gap-[30px] rounded-[10px] bg-panel p-[15px] md:p-[25px] md:flex-row"
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-[180px] w-full rounded-[10px] object-cover md:h-auto md:w-[320px]"
            />
            <div className="flex flex-1 flex-col">
              <h2 className="mb-[10px] text-[clamp(20px,2.2vw,28px)] font-medium">
                {project.title}
              </h2>
              <p className="mb-[16px] leading-[1.7] text-xs md:text-sm text-[#ababab]">
                {project.longDescription}
              </p>
              <div className="mb-[16px] flex flex-wrap gap-[8px]">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[4px] bg-brand/20 px-[10px] py-[4px] text-[12px] text-brand"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {project.link !== '#' && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-fit rounded-[6px] border border-brand px-[24px] py-[10px] text-[14px] text-white no-underline transition-colors duration-300 hover:bg-brand"
                >
                  View Project
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;