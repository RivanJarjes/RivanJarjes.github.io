'use client';

export function ProjectLink({ targetId, children }: { targetId: string; children: React.ReactNode }) {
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
      className="underline decoration-[var(--border-color)] underline-offset-4 transition-colors hover:text-[var(--accent-color)] hover:decoration-[var(--accent-color)]"
    >
      {children}
    </a>
  );
}
