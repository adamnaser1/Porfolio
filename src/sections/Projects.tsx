import { useState } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

const projects: Project[] = [
  {
    title: 'Multi-Store E-Commerce & Retail ERP',
    description: 'Plateforme SaaS multi-boutiques avec ERP/POS, PostgreSQL RLS, MFA/RBAC, paiements tunisiens, inventaire, facturation A4, fidélité et interface FR/EN/AR.',
    image: 'gradient-1',
    tags: ['Next.js 15', 'React 19', 'Supabase', 'PostgreSQL', 'Three.js'],
    liveUrl: '#',
    githubUrl: 'https://github.com/adamnaser1',
    featured: true,
  },
  {
    title: 'Qahwati – POS & Stock SaaS',
    description: 'Application bilingue de vente, stock et gestion du crédit pour cafés, avec réconciliation quotidienne, rapports de profit, exports CSV et sauvegarde JSON.',
    image: 'gradient-2',
    tags: ['React', 'Tailwind CSS', 'Recharts', 'Supabase'],
    liveUrl: '#',
    githubUrl: 'https://github.com/adamnaser1',
    featured: true,
  },
  {
    title: 'CaloCal – AI Calorie Tracker',
    description: 'Application full-stack avec reconnaissance IA des aliments et analyse nutritionnelle, front-end React/TypeScript et back-end Python.',
    image: 'gradient-3',
    tags: ['React', 'TypeScript', 'Python', 'AI', 'Vercel'],
    liveUrl: 'https://calocal-self.vercel.app',
    githubUrl: 'https://github.com/adamnaser1/CaloCal',
    featured: true,
  },
  {
    title: 'Sokkar Care 2 – Diabetes PWA',
    description: 'PWA bilingue pour le suivi des patients et de la glycémie, avec simulateur d’insuline, recettes adaptées et notifications push.',
    image: 'gradient-4',
    tags: ['React 18', 'TypeScript', 'Zustand', 'Supabase'],
    liveUrl: 'https://sokkar-care.vercel.app',
    githubUrl: 'https://github.com/adamnaser1/Sokkar-Care',
    featured: true,
  },
  {
    title: 'Sokari – Android Glucose Tracker',
    description: 'Application Android native permettant d’enregistrer la glycémie quotidienne et de consulter des statistiques détaillées.',
    image: 'gradient-5',
    tags: ['Android Studio', 'Kotlin', 'Java'],
    liveUrl: '#',
    githubUrl: 'https://github.com/adamnaser1',
    featured: false,
  },
  {
    title: 'Lien Game – Interactive Web Game',
    description: 'Jeu interactif développé pour le navigateur avec des technologies web modernes.',
    image: 'gradient-6',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    liveUrl: '#',
    githubUrl: 'https://github.com/adamnaser1/Lien-Game',
    featured: false,
  },
];

const gradients: Record<string, string> = {
  'gradient-1': 'from-cyan-500 to-blue-600',
  'gradient-2': 'from-amber-500 to-orange-600',
  'gradient-3': 'from-green-500 to-emerald-600',
  'gradient-4': 'from-red-500 to-pink-600',
  'gradient-5': 'from-violet-500 to-purple-600',
  'gradient-6': 'from-indigo-500 to-blue-600',
};

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const filteredProjects = filter === 'featured' ? projects.filter((project) => project.featured) : projects;

  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">Mes Projets Récents</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Une sélection de produits SaaS, applications mobiles, PWA et solutions full-stack.</p>
        </div>

        <div className="flex justify-center gap-2 mb-12 reveal">
          <button onClick={() => setFilter('all')} className={`px-6 py-2.5 text-sm font-medium rounded-full transition-all ${filter === 'all' ? 'bg-primary text-white' : 'bg-muted text-muted-foreground hover:text-foreground'}`}>Tous les Projets</button>
          <button onClick={() => setFilter('featured')} className={`px-6 py-2.5 text-sm font-medium rounded-full transition-all ${filter === 'featured' ? 'bg-primary text-white' : 'bg-muted text-muted-foreground hover:text-foreground'}`}>En Vedette</button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div key={project.title} className="reveal-scale group" style={{ transitionDelay: `${(index % 6) * 100}ms` }}>
              <div className="h-full glass rounded-2xl overflow-hidden hover:bg-white/10 transition-all hover:-translate-y-2 hover:glow">
                <div className={`relative h-48 bg-gradient-to-br ${gradients[project.image]} overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute inset-0 flex items-center justify-center"><div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center"><span className="text-2xl font-bold text-white">{project.title.charAt(0)}</span></div></div>
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    {project.liveUrl !== '#' && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors" aria-label="Voir le projet"><ExternalLink size={20} /></a>}
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors" aria-label="Voir le code"><Github size={20} /></a>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3"><h3 className="text-lg font-semibold text-foreground group-hover:text-cyan-400 transition-colors">{project.title}</h3><ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => <span key={tag} className="px-2.5 py-1 text-xs font-medium text-muted-foreground bg-muted rounded-lg">{tag}</span>)}
                    {project.tags.length > 3 && <span className="px-2.5 py-1 text-xs font-medium text-muted-foreground bg-muted rounded-lg">+{project.tags.length - 3}</span>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center reveal">
          <a href="https://github.com/adamnaser1" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-foreground bg-secondary rounded-full hover:bg-secondary/80 transition-all hover:scale-105 border border-border"><Github className="w-5 h-5" />Voir plus sur GitHub</a>
        </div>
      </div>
    </section>
  );
}
