// import React from 'react';
// import { Hero } from '../components/Hero';
// import { BentoGrid } from './components/BentoGrid';
// import { Experience } from './components/Experience';
// import { Projects } from './components/Projects';
// import { Contact } from './components/Contact';
// import { BlogSection } from './components/BlogSection';

// interface HomeProps {
//   onProjectClick: (projectId: string) => void;
//   onBlogPostClick: (blogId: string) => void;
//   onViewAllBlogs: () => void;
//   onViewWork: () => void;
// }

// export const Home: React.FC<HomeProps> = ({ onProjectClick, onBlogPostClick, onViewAllBlogs, onViewWork }) => {
//   return (
//     <>
//       <Hero onViewWork={onViewWork} />
      // <BentoGrid />
      // <Projects onProjectClick={onProjectClick} onViewAllProjects={onViewWork} />
      // <Experience />
      // <BlogSection onBlogPostClick={onBlogPostClick} onViewAllClick={onViewAllBlogs} />
      // <Contact />
//     </>
//   );
// };

"use client";
import { Hero } from '../components/Hero';
import { BentoGrid } from '../components/BentoGrid';
import { Experience } from '../components/Experience';
import { Contact } from '../components/Contact';

interface HomeProps {
  onProjectClick: (projectId: string) => void;
  onBlogPostClick: (blogId: string) => void;
  onViewAllBlogs: () => void;
  onViewWork: () => void;
}

export default function Page() {
  const onProjectClick = (id: string) => {};
  const onBlogPostClick = (id: string) => {};
  const onViewAllBlogs = () => {};
  const onViewWork = () => {};

  return (
    <>
      <Hero onViewWork={onViewWork} />
      <BentoGrid />
      <Experience />
      <Contact />
    </>
  );
}
