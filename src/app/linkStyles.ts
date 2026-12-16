export const LINK_STYLES = {
  accent:
    'text-[var(--accent-color)] underline decoration-[var(--accent-color)] underline-offset-4 transition-colors hover:text-[var(--foreground)] hover:decoration-[var(--border-color)]',
  title:
    'underline decoration-transparent underline-offset-4 transition-colors hover:text-[var(--accent-color)] hover:decoration-[var(--accent-color)]',
};

export type LinkVariant = keyof typeof LINK_STYLES;
