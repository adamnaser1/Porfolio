import { Code2, Globe, Zap, Smartphone } from 'lucide-react';

const stats = [
	{ value: '3+', label: 'Années d’expérience' },
	{ value: '8+', label: 'Projets majeurs' },
	{ value: 'EN / FR / AR', label: 'Interfaces multilingues' },
	{ value: 'MFA / RLS', label: 'Sécurité applicative' },
];

const services = [
	{
		icon: Globe,
		title: 'Développement Full-Stack',
		description: 'Applications avec React, Next.js, Node.js, Python, Laravel, .NET Core, Supabase et PostgreSQL.',
	},
	{
		icon: Zap,
		title: 'Automatisation n8n',
		description: 'Workflows fiables avec APIs REST, webhooks, Google Workspace, Telegram et WhatsApp.',
	},
	{
		icon: Smartphone,
		title: 'Applications Mobiles',
		description: 'PWA, React Native, Flutter et applications Android avec Kotlin ou Java.',
	},
	{
		icon: Code2,
		title: 'ERP & E-Commerce',
		description: 'Boutiques multi-tenants, POS, gestion de stock, paiement, rapports et CRM léger.',
	},
];

export default function About() {
	return (
		<section id="about" className="relative py-24 md:py-32">
			{/* Background Elements */}
			<div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
			<div className="absolute top-1/3 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px]" />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<div className="text-center mb-16 reveal">
					<span className="inline-block px-4 py-1.5 text-sm font-medium text-primary bg-primary/10 rounded-full mb-4">
						À Propos de Moi
					</span>
					<h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
						Passionné par les
						<span className="text-gradient"> Solutions Digitales</span>
					</h2>
					<p className="text-lg text-muted-foreground max-w-2xl mx-auto">
						Full-Stack Developer bilingue spécialisé dans les applications web, mobiles, l’e-commerce et l’automatisation.
					</p>
				</div>

				{/* Main Content Grid */}
				<div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
					{/* Image/Visual Side */}
					<div className="reveal-left">
						<div className="relative">
							{/* Main Image Container */}
							<div className="relative aspect-square max-w-md mx-auto lg:mx-0">
								<div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl rotate-6 opacity-50" />
								<div className="relative h-full bg-card rounded-3xl border border-border overflow-hidden">
									<div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-600/20" />
									<div className="h-full flex items-center justify-center">
										<div className="text-center p-8">
											<div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
												<span className="text-5xl font-bold text-white">AN</span>
											</div>
											<h3 className="text-2xl font-bold text-foreground mb-2">Adam Naser</h3>
											<p className="text-muted-foreground">Full-Stack Developer & n8n Specialist</p>
										</div>
									</div>
								</div>
							</div>

							{/* Floating Badge */}
							<div className="absolute -bottom-4 -right-4 md:bottom-8 md:-right-8 p-4 glass rounded-2xl animate-float">
								<div className="flex items-center gap-3">
									<div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
										<Zap className="w-6 h-6 text-cyan-400" />
									</div>
									<div>
										<p className="text-sm font-semibold text-foreground">n8n Automations</p>
										<p className="text-xs text-muted-foreground">APIs · Workflows · SaaS</p>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Text Content Side */}
					<div className="reveal-right">
						<h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
							Je transforme des besoins métiers en produits digitaux complets
						</h3>
						<div className="space-y-4 text-muted-foreground mb-8">
							<p>
								Titulaire d’un Bachelor appliqué en Technologies de l’Information — Multimédia et Développement Web, j’ai plus de 3 ans d’expérience dans le développement web et mobile.
							</p>
							<p>
								Je construis des interfaces modernes avec <strong className="text-foreground">React, Next.js et TypeScript</strong>, des back-ends sécurisés avec <strong className="text-foreground">Node.js, Python et Supabase</strong>, et des workflows d’automatisation avec n8n.
							</p>
							<p>
								Je développe actuellement une plateforme e-commerce multi-boutiques avec ERP et POS, intégrant PostgreSQL RLS/RPC, MFA/RBAC, paiements tunisiens et une expérience multilingue FR/EN/AR.
							</p>
						</div>

						{/* Skills Tags */}
						<div className="flex flex-wrap gap-2">
							{['React 19', 'Next.js 15', 'TypeScript', 'Node.js', 'Python', 'Supabase', 'PostgreSQL', 'n8n', 'Android'].map((skill) => (
								<span
									key={skill}
									className="px-3 py-1.5 text-sm font-medium text-muted-foreground bg-muted rounded-lg border border-border hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
								>
									{skill}
								</span>
							))}
						</div>
					</div>
				</div>

				{/* Stats */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20">
					{stats.map((stat, index) => (
						<div key={stat.label} className="reveal p-6 md:p-8 glass rounded-2xl text-center" style={{ transitionDelay: `${index * 100}ms` }}>
							<p className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.value}</p>
							<p className="text-sm text-muted-foreground">{stat.label}</p>
						</div>
					))}
				</div>

				{/* Services */}
				<div>
					<h3 className="text-2xl md:text-3xl font-bold text-center text-foreground mb-10 reveal">Mes Services</h3>
					<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
						{services.map((service, index) => (
							<div key={service.title} className="reveal-scale group p-6 glass rounded-2xl hover:bg-white/10 transition-all hover:-translate-y-2" style={{ transitionDelay: `${index * 100}ms` }}>
								<div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4 group-hover:bg-cyan-500/30 transition-colors">
									<service.icon className="w-6 h-6 text-cyan-400" />
								</div>
								<h4 className="text-lg font-semibold text-foreground mb-2">{service.title}</h4>
								<p className="text-sm text-muted-foreground">{service.description}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
