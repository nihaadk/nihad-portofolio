import type { ReactNode } from 'react';

interface LinkButtonProps {
  link: string;
  text: string;
  icon: ReactNode;
}

const LinkButton = ({ link, text, icon }: LinkButtonProps) => {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
      <span aria-hidden="true" className="text-base">
        {icon}
      </span>
      {text}
    </a>
  );
};

export default LinkButton;
