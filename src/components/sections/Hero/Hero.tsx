import { Container } from '../../layout/Container/Container';
import { Orbit } from '../../ui/Orbit/Orbit';
import style from './Hero.module.css';

export const Hero = () => {
	return (
		<section className={style.hero}>
			<Container className={style.hero__container}>
				<div>
					<h1 className={style.hero__title}>
						<span>Learn web </span>
						development
						<span>with a mentor </span>
					</h1>
					<div className={style.hero__descWrapper}>
						<p className={style.hero__desc}>
							Online school with 9 courses from HTML to Fullstack, 3 weeks to 9
							months long. A mentor reviews every assignment, and you finish
							with a portfolio project.
						</p>
						<button className={style.hero__cta}>Browse courses</button>
					</div>
				</div>
				<Orbit />
			</Container>
		</section>
	);
};
