import type { ProjectDetail } from '../types';
import cadiai from '../assets/images/cadi-ai.jpg';
import mindease from '../assets/images/mindease.jpg';
import acai from '../assets/images/acai.jpg';
import campusNavigator from '../assets/images/campus-navigator.jpg';
import impulseCraft from '../assets/images/impulse-craft.jpg';
import theLearningCraft from '../assets/images/the-learning-craft.jpg';

export const PROJECTS: ProjectDetail[] = [
  {
    id: 'cadi-ai',
    image: cadiai,
    title: 'Cadi AI — Patient Monitoring System',
    description:
      'Frontend for a patient monitoring platform helping healthcare providers and caregivers track patient activity and health information.',
    longDescription:
      "Cadi AI is a patient monitoring platform built for PN Africa. I built the frontend; secure login and role-based access, a patient management interface, monitoring dashboards, alert detail views, and admin interfaces etc. working through to UAT and MVP deployment.",
    techStack: ['React', 'TypeScript'],
    link: 'https://www.cadiai.online/',
  },
  {
    id: 'mindease',
    image: mindease,
    title: 'MindEase — AI Mental Health Chatbot',
    description:
      'Frontend for an AI-powered chatbot offering empathetic, personalized mental health support and accessible guidance for users in distress.',
    longDescription:
      'MindEase is a team project built around an AI-powered chatbot designed to offer empathetic, personalized mental health support. I worked on the frontend of the prototype, focused on making the interface feel calm and accessible.',
    techStack: ['React', 'JavaScript'],
    link: 'https://mindease-ai-coral.vercel.app/',
  },
  {
    id: 'the-learning-craft',
    image: theLearningCraft,
    title: 'The Learning Craft Website',
    description:
      'A website for The Learning Craft, a learning platform providing educational resources and tools for students and educators.',
    longDescription:
      "The Learning Craft is a learning platform designed to provide educational resources and tools for students and educators. I worked on the full website, focusing on creating an engaging and user-friendly interface.",
    techStack: ['React', 'TypeScript'],
    link: 'https://the-learning-craft.netlify.app/',
  },
  {
    id: 'impulse-craft-website',
    image: impulseCraft,
    title: 'ImpulseCraft Website',
    description:
      'A website for Impulse Craft, a creative agency providing tourism and development services.',
    longDescription:
      "Impulse Craft is a creative agency providing tourism and development services. I worked on the website, focusing on creating an engaging and user-friendly interface.",
    techStack: ['React', 'TypeScript'],
    link: 'https://impulsecraft.netlify.app/',
  },
  {
    id: 'acai',
    image: acai,
    title: 'Acai - Food Delivery Application',
    description:
      'A full-stack food delivery application covering both frontend and backend capabilities.',
    longDescription:
      'Acai is a personal, full-stack food delivery application — browsing menus, placing and managing orders and delivery — with a React frontend backed by a Node.js and Express.js API and a MongoDB database.',
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    link: 'https://acai-food-delivery.netlify.app/',
  },
  {
    id: 'campus-navigator',
    image: campusNavigator,
    title: 'Campus Navigator',
    description:
      'Frontend pages for a mobile campus navigation app providing route guidance, location search, and offline support.',
    longDescription:
      "Campus Navigator is a mobile app built with Google Developers' Group on Campus, Covenant University, providing route guidance, location search, and offline support to help students find places on campus.",
    techStack: ['React Native', 'JavaScript'],
    link: '#',
  },
  
];