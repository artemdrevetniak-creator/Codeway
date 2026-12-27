import { SunIcon } from 'lucide-react';
import style from './Header.module.css';
import { Container } from '../Container/Container';

const NavLink = ({ href, label }: { href: string; label: string }) => {
	return (
		<a href={href} className={style.header__navLink}>
			{label}
		</a>
	);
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
		<header className={style.header}>
			<Container className={style.header__container}>
				<a href='#' className={style.header__logo}>
					<span aria-hidden='true' />
					Codeway
				</a>
				<nav className={style.header__nav}>
					{NAV.map(link => (
						<NavLink key={link.href} {...link} />
					))}
				</nav>
				<div className={style.header__btnWrapper}>
					<button className={style.header__themeToggle}>
						<SunIcon />
					</button>
					<button className={style.header__cta}>Book a consultation</button>
				</div>
			</Container>
		</header>
	);
};
