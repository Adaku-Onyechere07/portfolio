import type { JSX } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import SectionTitle from './SectionTitle';


const Portfolio = (): JSX.Element => {
  return (
    <div id="portfolio" className="py-[60px]">
      <div className="px-[8%] max-[960px]:px-[5%]">
        <SectionTitle text="My Projects" />

        <div className="mt-[50px] grid grid-cols-3 gap-[30px] max-[960px]:grid-cols-2 max-[600px]:grid-cols-1">
          {PROJECTS.slice(0, 3).map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.15, ease: 'easeOut' }}
              className="group relative overflow-hidden rounded-[10px]"
            >
              <img
                src={project.image}
                alt={project.title}
                className="block h-[280px] w-full rounded-[10px] object-cover transition-transform duration-500 group-hover:scale-110 max-[600px]:h-[240px]"
              />
              <div className="absolute inset-0 flex translate-y-full flex-col items-center justify-center overflow-hidden rounded-[10px] bg-gradient-to-b from-black/60 to-brand py-[20px] text-center text-[14px] transition-transform duration-500 group-hover:translate-y-0 md:py-[30px]">
                <h3 className="mb-[12px] text-[clamp(14px,1.5vw,18px)] font-medium">
                  {project.title}
                </h3>
                <p className="px-[16px] text-[clamp(12px,1.2vw,14px)] leading-[1.5]">
                  {project.description}
                </p>
                <a
                  href={project.link}
                  className="mt-[16px] flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-white text-[18px] text-brand no-underline"
                >
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <Link
          to="/projects"
          className="mx-auto mt-[50px] block w-fit rounded-[6px] border border-brand px-[50px] py-[14px] text-white no-underline transition-colors duration-500 hover:bg-brand max-[600px]:px-[35px] max-[600px]:py-[12px]"
        >
          See more
        </Link>
      </div>
    </div>
  );
};

export default Portfolio;