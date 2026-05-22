const ROUTES = {
	home: {
		title: 'Home',
		render: () => {
			const routeView = document.getElementById('route-view');
			if (routeView) routeView.innerHTML = '<div id="home-section"></div>';
			renderHomeSection();
		}
	},
	about: {
		title: 'About Me',
		render: () => {
			const routeView = document.getElementById('route-view');
			if (routeView) routeView.innerHTML = '<div id="about-section"></div>';
			renderAboutSection();
		}
	},
	building: {
		title: 'Things I\'m Currently Nerding Out About',
		render: () => {
			const routeView = document.getElementById('route-view');
			if (routeView) routeView.innerHTML = '<div id="building-section"></div>';
			renderBuildingSection();
		}
	},
	'coding-profiles': {
		title: 'Coding Profiles',
		render: () => {
			const routeView = document.getElementById('route-view');
			if (routeView) routeView.innerHTML = '<div id="coding-profiles-section"></div>';
			renderCodingProfilesSection();
		}
	},
	experience: {
		title: 'Experience & Leadership',
		render: () => {
			const routeView = document.getElementById('route-view');
			if (routeView) routeView.innerHTML = '<div id="experience-section"></div>';
			renderExperienceSection();
		}
	},
	projects: {
		title: 'Featured Projects',
		render: () => {
			const routeView = document.getElementById('route-view');
			if (routeView) routeView.innerHTML = '<div id="projects-section"></div>';
			renderProjectsSection();
		}
	},
	testimonials: {
		title: 'Testimonials & Recommendations',
		render: () => {
			const routeView = document.getElementById('route-view');
			if (routeView) routeView.innerHTML = '<div id="testimonials-section"></div>';
			renderTestimonialsSection();
		}
	},
	contact: {
		title: 'Contact & Profiles',
		render: () => {
			const routeView = document.getElementById('route-view');
			if (routeView) routeView.innerHTML = '<div id="contact-section"></div>';
			renderContactSection();
		}
	}
};

function getCurrentRoute() {
	const rawHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
	return ROUTES[rawHash] ? rawHash : 'home';
}

function updateActiveNav(routeKey) {
	document.querySelectorAll('[data-route-link]').forEach(link => {
		const targetRoute = link.getAttribute('data-route-link');
		const isActive = targetRoute === routeKey;
		link.classList.toggle('text-brand-600', isActive);
		link.classList.toggle('dark:text-brand-500', isActive);
		link.classList.toggle('text-slate-600', !isActive);
		link.classList.toggle('dark:text-slate-300', !isActive);
	});
}

function renderRoute() {
	const routeKey = getCurrentRoute();
	const route = ROUTES[routeKey] || ROUTES.home;
	route.render();
	updateActiveNav(routeKey);
	document.title = `Vaibhav Kushwaha | ${route.title}`;
	const routeView = document.getElementById('route-view');
	if (routeView) routeView.scrollIntoView({ behavior: 'smooth', block: 'start' });
	window.dispatchEvent(new CustomEvent('route:change', { detail: { routeKey } }));
}

function ensureRoute() {
	if (!window.location.hash) {
		window.location.hash = '#/home';
	} else {
		renderRoute();
	}
}

window.addEventListener('hashchange', renderRoute);
ensureRoute();