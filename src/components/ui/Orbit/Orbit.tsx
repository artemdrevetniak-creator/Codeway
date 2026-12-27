import type { CSSProperties } from 'react';
import style from './Orbit.module.css';

import html5 from '@/assets/logos/html5.svg';
import css3 from '@/assets/logos/css3.svg';
import javascript from '@/assets/logos/javascript.svg';
import typescript from '@/assets/logos/typescript.svg';
import react from '@/assets/logos/react.svg';
import nodejs from '@/assets/logos/nodejs.svg';
import python from '@/assets/logos/python.svg';
import git from '@/assets/logos/git.svg';
import github from '@/assets/logos/github.svg';
import figma from '@/assets/logos/figma.svg';
import { orbitTech } from '../../../data/content';
import type { TechId } from '../../../data/types';

const logos: Record<TechId, string> = {
	html5,
	css3,
	javascript,
	typescript,
	react,
	nodejs,
	python,
	git,
	github,
	figma,
};

const at = (turn: number) => ({ '--angle': `${turn}turn` }) as CSSProperties;

export const Orbit = () => {
	return (
		<div className={style.orbit}>
			<div className={style.orbit__ring} />
			<p className={style.orbit__center}>
				<strong>{orbitTech.length}</strong>
				<span>technologies, from your first tag to your own server</span>
			</p>
			<ul className={style.orbit__wheel}>
				{orbitTech.map(({ id, label }, index) => (
					<li
						key={id}
						className={style.orbit__chip}
						style={at(index / orbitTech.length)}
					>
						<img src={logos[id]} alt={label} />
					</li>
				))}
			</ul>
		</div>
	);
};
