'use client';

import { LINK_STYLES, type LinkVariant } from './linkStyles';

export function ProjectLink({
  targetId,
  children,
  variant = 'accent',
}: {
  targetId: string;
  children: React.ReactNode;
  variant?: LinkVariant;
}) {
  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    history.replaceState(null, '', `#${targetId}`);
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // Restart the highlight animation even if it was already applied.
    target.classList.remove('highlight');
    void target.offsetWidth;
    target.classList.add('highlight');
  }

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      className={LINK_STYLES[variant]}
    >
      {children}
    </a>
  );
}
