import { useState } from 'react';
import type { JSX } from 'react';
import { motion } from 'framer-motion';
import type {
  EducationItem,
  TabDefinition,
  TabId,
  SkillItem,
  WorkExperienceItem,
} from '../types';
import photo from '../assets/images/user.jpg'
import SectionTitle from './SectionTitle';

const SKILLS: SkillItem[] = [
  { title: 'Offensive Security', description: 'Penetration testing, vulnerability tracking and patch verification, SOC Analysis, and vendor risk assessment (TPRM)' },
  { title: 'Frontend Development', description: 'TypeScript, JavaScript, React, React Native, NativeWind, Tailwind CSS' },
  { title: 'Backend & Programming', description: 'Python (Django), Java, C#, Node.js, Express.js, MongoDB' },
  { title: 'Prompt Engineering', description: 'Certified prompt engineering (OB Translate) for LLM-powered application workflows' },
];

const WORK_EXPERIENCE: WorkExperienceItem[] = [
  { period: 'Sept 2026 – Nov 2026', role: 'Frontend Developer, PN Africa', description: "Built the frontend for Cadi AI, a patient monitoring system catering to about 3 different user roles up to deployment." },
  { period: 'Apr 2026 – Oct 2026', role: 'Cybersecurity Intern, IHS Towers Nigeria', description: 'Triaged security alerts as part of a team monitoring ~3000 global assets, ran vendor risk assessments and TPRM processes, penetration tests on custom applications etc.' },
  { period: 'Mar 2026 – Sept 2026', role: 'Frontend Engineering Intern, ImpulseCraft Ltd. (Remote)', description: "Built the admin page for the Hykers mobile app managing over 20 admin functions, developed the official websites for ImpulseCraft Ltd. and The Learning Craft within 6-weeks, and contributed to Hykers v2 frontend with a modernized UI/UX." },
];

const EDUCATION: EducationItem[] = [
  { period: '2023 – Present', institution: 'Covenant University, Ota, Ogun State', program: 'B.Sc. Computer Science' },
];

const CERTIFICATIONS: string[] = [
  'OPSWAT Cybersecurity Fundamentals Associate (2026)',
  'OPSWAT Critical Infrastructure Protection Certification (2026)',
  'OB Translate — Prompt Engineering Certificate (2023)',
  'CompTIA IT Essentials Certificate (2021, 2022, 2024)',
];

const TABS: TabDefinition[] = [
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Work Experience' },
  { id: 'education', label: 'Education & Certifications' },
];

const About = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState<TabId>('skills');

  return (
    <div id="about" className="py-[80px] text-[#ababab]">
      <div className="px-[8%] max-[960px]:px-[5%]">
        <div className="flex flex-wrap justify-between gap-[40px]">
          <div className="max-w-[30%] flex-[0_0_30%] max-[960px]:mx-auto max-[960px]:max-w-[280px] max-[960px]:flex-[0_0_100%] max-[600px]:max-w-[240px]">
            <motion.img
              id="about-text"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              src={photo}
              alt="Adaku Onyechere"
              className="block aspect-[2/3] h-auto w-full rounded-[18px] object-cover"
            />
          </div>

          <div className="flex-[1_1_60%] max-[960px]:flex-[0_0_100%]">
            <SectionTitle text="About Me" />

            <motion.p
              id="about-text"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="text-[15px] leading-[1.7]"
            >
              I am a Computer Science student and Software Engineer & Cybersecurity Analyst
              with hands-on experience across frontend development and offensive security.
              I've built production interfaces for patient monitoring and mobile platforms,
              and run vulnerability assessments and penetration tests in a live enterprise
              security environment.
            </motion.p>

            <div className="my-[20px] mb-[40px] flex flex-wrap md:gap-[20px] text-[#d0d0d0] max-[600px]:mb-[30px] max-[600px]:gap-[8px]">
              {TABS.map((tab) => (
                <p
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer whitespace-nowrap text-[clamp(13px,1.5vw,18px)] font-medium transition-colors duration-300 after:absolute after:-bottom-[8px] after:left-0 after:h-[3px] after:bg-brand after:transition-all after:duration-500 after:content-[''] max-[600px]:text-[13px] pt-5 md:pt-0 ${
                    activeTab === tab.id ? 'text-white after:w-full' : 'text-[#d0d0d0] after:w-0'
                  }`}
                >
                  {tab.label}
                </p>
              ))}
            </div>

            {activeTab === 'skills' && (
              <ul>
                {SKILLS.map((skill, idx) => (
                  <motion.li
                    key={skill.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: idx * 0.12, ease: 'easeOut' }}
                    className="my-[10px] list-none text-[clamp(14px,1.5vw,18px)] leading-[1.6]"
                  >
                    <span className="text-[12px] text-[#b54769]">{skill.title}</span>
                    <br />
                    {skill.description}
                  </motion.li>
                ))}
              </ul>
            )}

            {activeTab === 'experience' && (
              <ul>
                {WORK_EXPERIENCE.map((job, idx) => (
                  <motion.li
                    key={job.role}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.12, ease: 'easeOut' }}
                    className="my-[10px] list-none text-[clamp(14px,1.5vw,18px)] leading-[1.6]"
                  >
                    <span className="text-[12px] text-[#b54769]">{job.period}</span>
                    <br />
                    <strong>{job.role}</strong> — {job.description}
                  </motion.li>
                ))}
              </ul>
            )}

            {activeTab === 'education' && (
              <div>
                <ul>
                  {EDUCATION.map((edu, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.12, ease: 'easeOut' }}
                      className="my-[10px] list-none text-[clamp(14px,1.5vw,18px)] leading-[1.6]"
                    >
                      <span className="text-[12px] text-[#b54769]">{edu.period}</span>
                      <br />
                      {edu.institution}
                      <br />
                      {edu.program}
                      {edu.cgpa ? ` — CGPA: ${edu.cgpa}` : ''}
                    </motion.li>
                  ))}
                </ul>
                <ul className="mt-[20px]">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <motion.li
                      key={cert}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.08, ease: 'easeOut' }}
                      className="my-[6px] list-none text-[clamp(13px,1.4vw,16px)] leading-[1.6] text-[#d0d0d0]"
                    >
                      {cert}
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;