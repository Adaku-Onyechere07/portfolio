import { useState } from 'react';
import type { JSX } from 'react';
import type { NavLink } from '../types';
// import HeroVisual from './HeroVisual';
import ada from "../assets/images/ADAKU.jpg"
import { motion } from 'framer-motion';

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#header' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

const Header = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const openMenu = (): void => setIsMenuOpen(true);
  const closeMenu = (): void => setIsMenuOpen(false);

  return (
    <div
      id="header"
      className="h-full w-full bg-black max-[960px]:py-[40px] max-[600px]:py-[30px]"
    >
      <div className="px-[8%] py-[10px] max-[960px]:px-[5%]">
        <nav className="flex flex-nowrap items-center justify-between py-[20px] pb-[10px]">
          <img
            src="/logo.svg"
            alt="Adaku Onyechere"
            className="h-[70px] w-auto shrink-0"
          />

          <ul
            className={`flex list-none items-center transition-[right] duration-500 max-[600px]:fixed max-[600px]:top-0 max-[600px]:z-[100] max-[600px]:h-screen max-[600px]:w-[220px] max-[600px]:flex-col max-[600px]:items-start max-[600px]:bg-brand max-[600px]:pt-[60px] ${
              isMenuOpen ? 'max-[600px]:right-0' : 'max-[600px]:right-[-220px]'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <li
                key={link.href}
                className="mx-[15px] my-[10px] max-[600px]:mx-[25px] max-[600px]:my-[18px] max-[600px]:block"
              >
                <a
                  href={link.href}
                  className="relative text-[16px] text-white no-underline after:absolute after:-bottom-[6px] after:left-0 after:h-[3px] after:w-0 after:bg-brand after:transition-all after:duration-500 after:content-[''] hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="absolute left-[20px] top-[20px] hidden border-none bg-transparent text-white max-[600px]:block"
            >
              <i className="fa-solid fa-xmark cursor-pointer text-[22px]" />
            </button>
          </ul>

          <button
            type="button"
            onClick={openMenu}
            aria-label="Open menu"
            className="hidden border-none bg-transparent text-white max-[600px]:block"
          >
            <i className="fa-solid fa-bars cursor-pointer text-[25px]" />
          </button>
        </nav>

        <div className="mt-[10%] flex items-center justify-between gap-[40px] max-[600px]:mt-[30%] lg:px-10">
          <img className="h-[200px] lg:h-[400px] w-auto" src={ada} alt="Adaku Onyechere" />
          <div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              Software Engineer & Cybersecurity Analyst
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
              className="mt-[20px] text-[clamp(28px,5vw,56px)] leading-[1.2] max-[600px]:text-[28px]"
            >
              Hi there, I&apos;m <span className="text-brand">Adaku</span>
              <br />
              Onyechere from Nigeria
            </motion.h1>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Header;