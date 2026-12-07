import { useEffect, useRef, useState } from 'react';

interface Skill {
  name: string;
  level: number;
  category: string;
}

const skills: Skill[] = [
	{ name: 'React 19', level: 92, category: 'Frontend' },
	{ name: 'Next.js 15', level: 90, category: 'Frontend' },
	{ name: 'TypeScript', level: 90, category: 'Frontend' },
	{ name: 'Tailwind CSS', level: 92, category: 'Frontend' },
	{ name: 'Angular / Ionic', level: 82, category: 'Frontend' },
	{ name: 'Three.js / Framer Motion', level: 78, category: 'Frontend' },
	{ name: 'Node.js', level: 88, category: 'Backend' },
	{ name: 'Python', level: 82, category: 'Backend' },
	{ name: 'Laravel / .NET Core', level: 78, category: 'Backend' },
	{ name: 'Supabase / PostgreSQL', level: 92, category: 'Backend' },
	{ name: 'REST APIs / Webhooks', level: 90, category: 'Backend' },
	{ name: 'Android / Kotlin / Java', level: 84, category: 'Mobile' },
	{ name: 'PWA / React Native', level: 82, category: 'Mobile' },
	{ name: 'Flutter', level: 72, category: 'Mobile' },
	{ name: 'n8n', level: 95, category: 'Automation' },
	{ name: 'Google Workspace', level: 88, category: 'Automation' },
	{ name: 'Git / GitHub / Docker', level: 86, category: 'Tools' },
	{ name: 'Playwright / Vitest', level: 80, category: 'Tools' },
];

const categories = ['All', 'Frontend', 'Backend', 'Mobile', 'Automation', 'Tools'];

function SkillBar({ skill, delay }: { skill: Skill; delay: number }) {
	const [width, setWidth] = useState(0);
	const barRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setTimeout(() => {
							setWidth(skill.level);
						}, delay);
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.5 }
		);

		if (barRef.current) {
			observer.observe(barRef.current);
		}

		return () => observer.disconnect();
	}, [skill.level, delay]);

	return (
		<div ref={barRef} className="group">
			<div className="flex items-center justify-between mb-2">
				<span className="text-sm font-medium text-foreground">{skill.name}</span>
				<span className="text-sm text-muted-foreground">{skill.level}%</span>
			</div>
			<div className="h-2 bg-muted rounded-full overflow-hidden">
				<div
					className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-1000 ease-out"
					style={{ width: `${width}%` }}
				/>
			</div>
		</div>
	);
}

export default function Skills() {
	const [activeCategory, setActiveCategory] = useState('All');

	const filteredSkills =
		activeCategory === 'All'
			? skills
			: skills.filter((skill) => skill.category === activeCategory);

	return (
		<section id="skills" className="relative py-24 md:py-32">
			{/* Background Elements */}
			<div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
			<div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[100px]" />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<div className="text-center mb-16 reveal">
					<span className="inline-block px-4 py-1.5 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
						Compétences & Expertise
					</span>
					<h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
						Technologies que je maîtrise
					</h2>
					<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
						Une stack moderne utilisée dans des produits SaaS, ERP, e-commerce,
						applications mobiles et automatisations.
					</p>
				</div>

				{/* Category Filter */}
				<div className="flex flex-wrap justify-center gap-2 mb-12 reveal">
					{categories.map((category) => (
						<button
							key={category}
							onClick={() => setActiveCategory(category)}
							className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all ${
								activeCategory === category
									? 'bg-primary text-white'
									: 'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'
							}`}
						>
							{category === 'All' ? 'Toutes' : category}
						</button>
					))}
				</div>

				{/* Skills Grid */}
				<div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
					{filteredSkills.map((skill, index) => (
						<div
							key={skill.name}
							className="reveal"
							style={{ transitionDelay: `${(index % 6) * 50}ms` }}
						>
							<SkillBar skill={skill} delay={index * 50} />
						</div>
					))}
				</div>

				{/* Soft Skills */}
				<div className="mt-20 reveal">
					<h3 className="text-xl font-semibold text-center text-foreground mb-8">
						Soft Skills
					</h3>
					<div className="flex flex-wrap justify-center gap-4">
						{[
							'Communication',
							'Résolution de problèmes',
							'Support technique',
							'Recueil des besoins',
							'Agile/Scrum',
							'Travail en équipe',
							'Créativité',
							'Autonomie',
						].map((skill, index) => (
							<div
								key={skill}
								className="reveal-scale px-6 py-3 glass rounded-xl text-foreground font-medium hover:bg-white/10 transition-all hover:scale-105 cursor-default"
								style={{ transitionDelay: `${index * 50}ms` }}
							>
								{skill}
							</div>
						))}
					</div>
				</div>

				{/* Languages */}
				<div className="mt-16 p-8 glass rounded-3xl reveal">
					<div className="flex flex-col md:flex-row items-center gap-6">
						<div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
							<svg
								className="w-8 h-8 text-white"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
								/>
							</svg>
						</div>
						<div className="text-center md:text-left flex-1">
							<h4 className="text-xl font-semibold text-foreground mb-2">
								Langues
							</h4>
							<div className="flex flex-wrap gap-4">
								<div className="flex items-center gap-2">
									<span className="text-cyan-400 font-medium">Arabe</span>
									<span className="text-muted-foreground text-sm">
										— Langue maternelle
									</span>
								</div>
								<div className="flex items-center gap-2">
									<span className="text-cyan-400 font-medium">Anglais</span>
									<span className="text-muted-foreground text-sm">
										— B2 (IELTS 6.0)
									</span>
								</div>
								<div className="flex items-center gap-2">
									<span className="text-cyan-400 font-medium">Français</span>
									<span className="text-muted-foreground text-sm">
										— Intermédiaire
									</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
