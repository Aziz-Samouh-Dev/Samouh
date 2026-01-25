
import { ExperienceItem, ProjectItem, SkillCategory, BlogPost } from './types';
import { Code2, Database, Layout, Server } from 'lucide-react';

// NOTE: Please rename your uploaded photo to 'hero.png' and place it in the public folder.
export const IMAGES = {
  hero: "./hero.png",
  profile: "https://picsum.photos/500/500", 
  contact: "https://picsum.photos/600/400" 
};

export const PERSONAL_INFO = {
  name: "Aziz Samouh",
  title: "Full Stack Web Developer",
  tagline: "Developing the future of web experiences.",
  email: "devaziz62@gmail.com",
  phone: "+212 611 839 811",
  location: "Hay Tayert Guelmim, Morocco",
  linkedin: "linkedin.com/in/aziz-samouh-212m",
  github: "github.com/Aziz-Samouh-Dev",
  whatsapp: "https://wa.me/212611839811",
  telegram: "https://t.me/azizsamouh",
  about: "I am Aziz Samouh, a 25-year-old Full Stack Developer specializing in modern web development. I thrive in team environments and am passionate about creating performant, user-centric applications using Laravel, React, and Tailwind CSS.",
  resume: "./cv.pdf"
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Full Stack Developer Intern",
    company: "Pubsilon",
    location: "Casablanca",
    period: "Feb 2025 - May 2025",
    description: "Participated in full stack development of web projects. Contributed to the design and realization of modern, performant applications.",
    type: 'work'
  },
  {
    id: "exp-2",
    role: "Intern",
    company: "Agence du Bassin Hydraulique",
    location: "Daraa Ouadnoun",
    period: "April 2023 - May 2023",
    description: "Technology stock management project using Laravel, Blade, TailwindCSS, and MySQL.",
    type: 'work'
  },
  {
    id: "edu-1",
    role: "Specialized Technician in Digital Development",
    company: "OFPPT ISTA GUELMIM",
    location: "Guelmim",
    period: "2021 - 2023",
    description: "specialized in digital development with Full Stack option.",
    type: 'education'
  },
  {
    id: "edu-2",
    role: "Baccalauréat",
    company: "Lycée Qualifiant Mohamed V",
    location: "Guelmim",
    period: "2021",
    description: "Physical Sciences",
    type: 'education'
  }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "houseLink",
    description: "A platform for buying, selling, and renting properties in Morocco.",
    longDescription: "houseLink is a comprehensive real estate platform designed to simplify the property market in Morocco. It bridges the gap between property owners, agents, and seekers by providing a seamless, intuitive interface for listing and discovering homes. The platform focuses on trust and transparency, ensuring that every listing is verified and every interaction is secure.",
    challenges: "One of the main challenges was implementing a complex filtering system that could handle thousands of properties while maintaining sub-second query times. Additionally, integrating an interactive map with real-time clustering for property locations required significant optimization to ensure smooth performance on mobile devices.",
    solution: "We utilized Laravel's eloquent relationships and advanced caching strategies (Redis) to optimize database queries. For the map, we implemented server-side clustering to reduce the payload sent to the client, resulting in a snappy, responsive map experience even with high data density.",
    features: [
      "Advanced Property Search & Filtering",
      "Interactive Map with Geolocation",
      "User Dashboard for Listing Management",
      "Secure Messaging System",
      "Responsive Design for Mobile & Desktop"
    ],
    technologies: ["Laravel", "Blade", "JavaScript", "TailwindCSS", "MySQL"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&h=2000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1600&h=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&h=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=1600&h=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1600&h=900&auto=format&fit=crop"
    ],
    link: "https://github.com/Aziz-Samouh-Dev",
    repoLink: "https://github.com/Aziz-Samouh-Dev"
  },
  {
    id: "proj-2",
    title: "Stock Management",
    description: "A specialized program for managing product flow, entry, and exit of goods.",
    longDescription: "This Stock Management System was built to address the inventory needs of mid-sized warehouses. It tracks the complete lifecycle of products from reception to dispatch. The system replaces manual spreadsheets with a robust, digital solution that provides real-time insights into stock levels, alerts for low inventory, and detailed reporting for decision-making.",
    challenges: "Ensuring data integrity during simultaneous multi-user access was critical. We needed to prevent race conditions where two warehouse managers might try to allocate the same stock simultaneously. Designing a UI that was data-dense yet easy to read on warehouse tablets was also a UX priority.",
    solution: "We implemented database transactions and pessimistic locking for critical inventory operations to guarantee data consistency. The UI was built using Tailwind CSS with a focus on high contrast and large touch targets for the tablet interface, streamlining the workflow for on-the-floor staff.",
    features: [
      "Real-time Inventory Tracking",
      "Barcode Scanning Integration",
      "Automated Low-Stock Alerts",
      "Supplier & Client Management",
      "PDF Report Generation"
    ],
    technologies: ["Laravel", "Blade", "JavaScript", "TailwindCSS", "MySQL"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&h=2000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&h=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1600&h=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?q=80&w=1600&h=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&h=900&auto=format&fit=crop"
    ],
    link: "https://github.com/Aziz-Samouh-Dev",
    repoLink: "https://github.com/Aziz-Samouh-Dev"
  },
  {
    id: "proj-3",
    title: "Vacances Management",
    description: "Application for managing employee leave requests and approval workflows.",
    longDescription: "Vacances Management streamlines the often chaotic process of handling employee leave requests. It provides a centralized dashboard for HR to approve or deny requests and a calendar view for managers to see team availability at a glance. The system automates email notifications and calculates leave balances automatically based on company policy.",
    challenges: "Modeling the complex logic of different leave types (sick, paid, unpaid, maternity) and their varying accrual rules was the biggest backend hurdle. On the frontend, creating a dynamic, drag-and-drop calendar interface that rendered quickly was essential for user adoption.",
    solution: "We developed a flexible 'Leave Policy' engine in Laravel that allows HR to configure different rules for different departments. For the frontend, we used modern JavaScript to build an interactive calendar component that communicates asynchronously with the backend, providing instant feedback without page reloads.",
    features: [
      "Role-based Access Control (Admin/Manager/Employee)",
      "Automated Email Notifications",
      "Visual Team Availability Calendar",
      "Leave Balance Calculator",
      "History & Audit Logs"
    ],
    technologies: ["Laravel", "Blade", "JavaScript", "TailwindCSS", "MySQL"],
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1000&h=2000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&h=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&h=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?q=80&w=1600&h=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=1600&h=900&auto=format&fit=crop"
    ],
    link: "https://github.com/Aziz-Samouh-Dev",
    repoLink: "https://github.com/Aziz-Samouh-Dev"
  }
];

export const SKILLS: SkillCategory[] = [
  {
    name: "Front-end",
    skills: ["ReactJS", "JavaScript (ES6+)", "Tailwind CSS", "Bootstrap", "HTML5/CSS3"]
  },
  {
    name: "Back-end",
    skills: ["PHP (Laravel)", "Node.js (Express)", "Python"]
  },
  {
    name: "Database & Tools",
    skills: ["MySQL", "MongoDB", "Git/GitHub", "GitLab", "Docker"]
  },
  {
    name: "Design",
    skills: ["Figma", "Adobe Photoshop", "Canva", "UI/UX Principles"]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-4",
    title: "Architecting Multi-tenancy in Laravel: A Practical Guide",
    excerpt: "Deciding between Single-Database and Multi-Database architectures? We explore the pros, cons, and implementation strategies for building SaaS applications in Laravel.",
    content: `Building a SaaS application often leads to one critical architectural decision: **Multi-tenancy**. How do you segregate data for different customers (tenants) while running a single codebase?

In this guide, we'll explore the two primary strategies for Laravel and see some code examples.

## Strategy 1: Single Database (Column Separation)

In this approach, all tenants share the same database and tables. Data is separated by a \`tenant_id\` column on every table.

![Single Database Architecture](https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop)

**Pros:**
*   Cost-effective (one DB instance).
*   Easier to maintain migrations.
*   Simple backup process.

**Cons:**
*   Weak data isolation (a coding error can leak data).
*   Backup/Restore per tenant is difficult.

### The Implementation: Global Scopes
Laravel makes this easy using Global Scopes and Traits.

\`\`\`php
// App/Models/Scopes/TenantScope.php
namespace App\\Models\\Scopes;

use Illuminate\\Database\\Eloquent\\Builder;
use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Scope;

class TenantScope implements Scope
{
    public function apply(Builder $builder, Model $model)
    {
        if (session()->has('tenant_id')) {
            $builder->where('tenant_id', session()->get('tenant_id'));
        }
    }
}
\`\`\`

You can then apply this scope via a Trait to any model:

\`\`\`php
trait BelongsToTenant 
{
    protected static function booted()
    {
        static::addGlobalScope(new TenantScope);
    }
}
\`\`\`

## Strategy 2: Multi-Database (Database Separation)

Every tenant gets their own database. The application connects to the correct database based on the subdomain (e.g., \`tenant1.app.com\`).

![Multi Database Architecture](https://images.unsplash.com/photo-1558494949-efc535b5c47c?q=80&w=1200&auto=format&fit=crop)

**Pros:**
*   Perfect data isolation.
*   Scalability (can move heavy tenants to dedicated servers).
*   Easy per-tenant backups.

**Cons:**
*   Complex infrastructure cost.
*   Running migrations across 1000s of DBs is slow.

## Best Packages

Don't reinvent the wheel. For robust multi-tenancy, I recommend:

1.  **Stancl/Tenancy**: The gold standard for Multi-DB. It handles automatic DB creation, domain mapping, and job queues seamlessly.
2.  **Spatie/Laravel-Multitenancy**: A lightweight, unopinionated package if you need custom logic.

## My Opinion

Start with **Single Database** if you are building a B2C app or a low-cost B2B tool. It keeps complexity low. Switch to **Multi-Database** only if you serve Enterprise clients who require strict data isolation compliance (GDPR/HIPAA).

Happy Coding!`,
    date: "July 2, 2025",
    readTime: "12 min read",
    category: "Architecture",
    image: "https://api.placid.app/u/2wagk?hl=Tenancy&subline=Automatic%20Multi-Tenancy&img=%24PIC%24https%3A%2F%2Fmadewithnetworkfra.fra1.digitaloceanspaces.com%2Fspatie-space-production%2F21289%2Ftenancy-for-laravel.jpg?q=80&w=1000&auto=format&fit=crop",
    author: "Aziz Samouh",
    authorImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?fit=crop&w=100&q=80"
  },
  {
    id: "blog-1",
    title: "Mastering Laravel 11: New Features & Best Practices",
    excerpt: "Explore the latest features in Laravel 11, including the streamlined directory structure, new middleware handling, and performance improvements.",
    content: "Laravel 11 introduces a slimmer application skeleton, making it easier than ever to get started. The removal of the Kernel class and the introduction of a dedicated application builder simplifies the request lifecycle. We also see major improvements in the `dumpable` trait and a more intuitive approach to model casting. In this article, we'll dive deep into how you can migrate your existing applications and leverage these new tools to write cleaner, more efficient PHP code.",
    date: "June 15, 2025",
    readTime: "6 min read",
    category: "Back-end",
    image: "https://images.unsplash.com/photo-1623479322729-28b25c16b011?q=80&w=1000&auto=format&fit=crop",
    author: "Aziz Samouh",
    authorImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?fit=crop&w=100&q=80"
  },
  {
    id: "blog-2",
    title: "Building Scalable React Applications with Tailwind CSS",
    excerpt: "Learn how to organize your React components and Tailwind classes to maintain a clean codebase as your project grows.",
    content: "When combining React with Tailwind CSS, component modularity is key. We'll discuss the 'atomic' design principle, how to create reusable UI primitives (Buttons, Inputs, Cards), and strategies for managing dynamic class names using `clsx` or `tailwind-merge`. We will also look at theming and dark mode implementation, ensuring your application remains consistent and accessible across all devices.",
    date: "May 28, 2025",
    readTime: "5 min read",
    category: "Front-end",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000&auto=format&fit=crop",
    author: "Aziz Samouh",
    authorImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?fit=crop&w=100&q=80"
  },
  {
    id: "blog-3",
    title: "The Future of Full Stack: Inertia.js vs Next.js",
    excerpt: "A comprehensive comparison between the Monolithic-like experience of Inertia.js and the API-first approach of Next.js.",
    content: "Choosing the right stack is crucial for project success. Inertia.js acts as the glue that holds a modern React frontend to a Laravel backend, allowing you to build single-page apps without the complexity of an API. Next.js, on the other hand, offers server-side rendering and static site generation out of the box. We compare development speed, SEO capabilities, and deployment complexity to help you decide which tool fits your next project.",
    date: "May 10, 2025",
    readTime: "8 min read",
    category: "Full Stack",
    image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?q=80&w=1000&auto=format&fit=crop",
    author: "Aziz Samouh",
    authorImage: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?fit=crop&w=100&q=80"
  }
];

export const ICONS_MAP: Record<string, any> = {
  "Front-end": Layout,
  "Back-end": Server,
  "Database & Tools": Database,
  "Design": Code2
};
