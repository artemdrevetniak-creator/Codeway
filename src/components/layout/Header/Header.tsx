import { SunIcon } from 'lucide-react';

const NavLink = ({ href, label }: { href: string; label: string }) => {
	return <a href={href}>{label}</a>;
};

const NAV = [
	{ href: '#', label: 'Courses' },
	{ href: '#', label: 'How it works' },
	{ href: '#', label: 'What’s included' },
	{ href: '#', label: 'Starts' },
	{ href: '#', label: 'About' },
	{ href: '#', label: 'Reviews' },
];

export const Header = () => {
	return (
		<header>
			<div>
				<a href='#'>
					<span aria-hidden='true' />
					Codeway
				</a>
				<nav>
					{NAV.map(link => (
						<NavLink key={link.href} {...link} />
					))}
				</nav>
				<button>
					<SunIcon />
				</button>
				<button>Book a consultation</button>
			</div>
		</header>
	);
};
