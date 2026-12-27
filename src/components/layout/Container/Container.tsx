import type { ReactNode } from 'react';
import style from './Container.module.css';

type ContainerProps = {
	children: ReactNode;
	className?: string;
};

export const Container = ({ children, className = '' }: ContainerProps) => {
	return <div className={`${style.container} ${className}`}>{children}</div>;
};
