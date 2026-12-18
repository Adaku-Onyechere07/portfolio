import type { JSX } from 'react';
import type { ServiceItem } from '../types';
import SectionTitle from './SectionTitle';

const SERVICES: ServiceItem[] = [
  {
    icon: 'fa-solid fa-shield-halved',
    title: 'Cybersecurity & Penetration Testing',
    description:
      'SIEM-based threat monitoring, vulnerability tracking, patch verification, and hands-on penetration testing of production applications, backed by OPSWAT certifications.',
  },
  {
    icon: 'fa-solid fa-crop-simple',
    title: 'Frontend Development',
    description:
      'React and TypeScript engineer who has shipped production interfaces for a patient monitoring platform, an admin dashboard, and multiple company websites, from design handoff to UAT.',
  },
  {
    icon: 'fa-solid fa-code',
    title: 'Backend Development',
    description:
      'Backend development with Node.js, Express.js, MongoDB, and Python (Django) for building web applications.',
  },
];

const Services = (): JSX.Element => {
  return (
    <div id="services" className="py-[60px]">
      <div className="px-[8%] max-[960px]:px-[5%]">
        <SectionTitle text="My Services" />

        <div className="group mt-[50px] overflow-hidden pt-[15px]">
          <div className="flex w-max animate-[marquee-left_25s_linear_infinite] gap-[30px] group-hover:[animation-play-state:paused]">
            {[...SERVICES, ...SERVICES].map((service, idx) => (
              <div
                key={`${service.title}-${idx}`}
                className="flex w-[300px] shrink-0 flex-col rounded-[10px] bg-panel px-[25px] py-[35px] text-[13px] font-light transition-[background,transform] duration-500 hover:-translate-y-[10px] hover:bg-brand sm:w-[340px]"
              >
                <i className={`${service.icon} mb-[25px] text-[45px]`} />
                <h2 className="mb-[12px] text-[clamp(18px,2vw,26px)] font-medium">
                  {service.title}
                </h2>
                <p className="flex-1 leading-[1.7]">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;