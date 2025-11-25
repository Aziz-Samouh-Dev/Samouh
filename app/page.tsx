"use client";
import { Hero } from '../components/Hero';
import { BentoGrid } from '../components/BentoGrid';

// interface HomeProps {
//   onProjectClick: (projectId: string) => void;
//   onBlogPostClick: (blogId: string) => void;
//   onViewAllBlogs: () => void;
//   onViewWork: () => void;
// }

export default function Page() {
  // const onProjectClick = (id: string) => {};
  // const onBlogPostClick = (id: string) => {};
  // const onViewAllBlogs = () => {};
  const onViewWork = () => {};

  return (
    <>
      <Hero onViewWork={onViewWork} />
      <BentoGrid />
    </>
  );
}
