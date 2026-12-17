import { profile, experience, volunteering, projects, education, skills, type Experience } from './data';
import { ProjectLink } from './ProjectLink';
import { LINK_STYLES, type LinkVariant } from './linkStyles';

const projectId = (name: string) => `project-${name.toLowerCase()}`;

// List entry with a short centered divider above every item except the first.
const DIVIDED_ITEM =
  'relative py-5 first:pt-0 last:pb-0 before:absolute before:left-[6.25%] before:top-0 before:h-px before:w-[87.5%] before:bg-[var(--border-color)] first:before:hidden';

function ExternalLink({
  href,
  children,
  variant = 'accent',
}: {
  href: string;
  children: React.ReactNode;
  variant?: LinkVariant;
}) {
  const external = href.startsWith('http') || href.endsWith('.pdf');
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={LINK_STYLES[variant]}
    >
      {children}
    </a>
  );
}

const SCHOOL_URLS: Record<string, string> = {
  'Toronto Metropolitan University': 'https://www.torontomu.ca',
  TMU: 'https://www.torontomu.ca',
  'University of Toronto': 'https://www.utoronto.ca',
};

function LinkSchools({ text, variant, includeCompanies = false }: { text: string; variant?: LinkVariant; includeCompanies?: boolean }) {
  const urls: Record<string, string> = includeCompanies
    ? { ...SCHOOL_URLS, Google: 'https://cloud.google.com', 'A Thinking Ape': 'https://www.athinkingape.com' }
    : SCHOOL_URLS;
  const pattern = includeCompanies
    ? /(Toronto Metropolitan University|TMU|University of Toronto|A Thinking Ape|Google)/
    : /(Toronto Metropolitan University|TMU|University of Toronto)/;
  return (
    <>
      {text.split(pattern).map((part, i) =>
        i % 2 === 1 ? (
          <ExternalLink key={i} href={urls[part]} variant={variant}>
            {part}
          </ExternalLink>
        ) : (
          part
        ),
      )}
    </>
  );
}

// Renders `[label](href)` links (`#id` hrefs scroll to that element), with school names auto-linked in the rest.
function RichText({ text, variant }: { text: string; variant?: LinkVariant }) {
  const parts = text.split(/\[([^\]]+)\]\(([^)]+)\)/);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 3 === 0) return <LinkSchools key={i} text={part} variant={variant} />;
        if (i % 3 === 2) return null;
        const href = parts[i + 1];
        return href.startsWith('#') ? (
          <ProjectLink key={i} targetId={href.slice(1)} variant={variant}>
            {part}
          </ProjectLink>
        ) : (
          <ExternalLink key={i} href={href} variant={variant}>
            {part}
          </ExternalLink>
        );
      })}
    </>
  );
}

function ExperienceItem({ job }: { job: Experience }) {
  return (
    <li className={DIVIDED_ITEM}>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-mono font-medium">
          {job.href ? (
            <ExternalLink href={job.href} variant="title">
              {job.company}
            </ExternalLink>
          ) : (
            job.company
          )}
        </h3>
        <Dates start={job.start} end={job.end} className="hidden sm:inline" />
      </div>
      <p className="mt-0.5 text-sm tabular-nums text-[var(--secondary-text)] sm:hidden">
        {job.start} – {job.end} · {job.location}
      </p>
      <div className="flex text-sm text-[var(--secondary-text)] sm:items-baseline sm:justify-between sm:gap-4">
        <p>{job.role}</p>
        <p className="hidden shrink-0 sm:block">{job.location}</p>
      </div>
      {job.project && (
        <p className="mt-2 text-[15px]">
          Project:{' '}
          <ProjectLink targetId={projectId(job.project)} variant="accent">
            {job.project}
          </ProjectLink>
        </p>
      )}
      {job.summary && <p className="mt-2 text-[15px] leading-relaxed">{job.summary}</p>}
      {job.tags && (
        <p className="mt-2 text-sm leading-relaxed text-[var(--secondary-text)]">{job.tags.join(' · ')}</p>
      )}
    </li>
  );
}

function Section({ id, title, index, children }: { id: string; title: string; index: number; children: React.ReactNode }) {
  return (
    <section id={id} className="fade-in mt-12" style={{ animationDelay: `${index * 80}ms` }}>
      <h2 className="mb-4 font-mono text-lg font-bold tracking-[-0.3px]">
        <span aria-hidden="true"># </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Dates({ start, end, className = '' }: { start: string; end: string; className?: string }) {
  return (
    <span className={`shrink-0 text-sm tabular-nums text-[var(--secondary-text)] ${className}`}>
      {start} – {end}
    </span>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-[640px] px-6 py-16 sm:py-24">
      <header className="fade-in">
        <h1 className="font-mono text-[28px] font-bold leading-8 tracking-[-0.5px] sm:text-[30px]">{profile.name}</h1>
        <p className="mt-2 font-mono text-sm text-[var(--secondary-text)]">
          {profile.role.split(' · ').map((part, i) => (
            <span key={part}>
              {i > 0 && <span className="hidden sm:inline"> · </span>}
              <span className="block sm:inline">
                <LinkSchools text={part} variant="title" includeCompanies />
              </span>
            </span>
          ))}
        </p>
        <div className="mt-6 space-y-4 leading-relaxed">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} variant="accent" />
            </p>
          ))}
        </div>
        <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {profile.links.map((link) => (
            <ExternalLink key={link.label} href={link.href} variant="accent">
              {link.label}
            </ExternalLink>
          ))}
        </nav>
      </header>

      <Section id="experience" title="Experience" index={1}>
        <ol>
          {experience.map((job) => (
            <ExperienceItem key={`${job.company}-${job.role}`} job={job} />
          ))}
        </ol>
      </Section>

      <Section id="volunteering" title="Volunteering" index={2}>
        <ol>
          {volunteering.map((job) => (
            <ExperienceItem key={`${job.company}-${job.role}`} job={job} />
          ))}
        </ol>
      </Section>

      <Section id="projects" title="Projects" index={3}>
        <ul>
          {projects.map((project) => (
            <li key={project.name} className={DIVIDED_ITEM}>
              <div id={projectId(project.name)} className="project">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-mono font-medium">{project.name}</h3>
                  <div className="flex shrink-0 gap-3 text-sm">
                    {project.links.map((link) => (
                      <ExternalLink key={link.label} href={link.href} variant="accent">
                        {link.label}
                      </ExternalLink>
                    ))}
                  </div>
                </div>
                <p className="mt-1.5 text-[15px] leading-relaxed">
                  <LinkSchools text={project.description} />
                </p>
                <div className="mt-2 flex items-baseline justify-between gap-4 text-sm text-[var(--secondary-text)]">
                  <p>{project.stack.join(' · ')}</p>
                  <span className="shrink-0 tabular-nums">{project.year}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-7 text-sm text-[var(--secondary-text)]">
          More on{' '}
          <ExternalLink href="https://github.com/rivanjarjes" variant="accent">
            GitHub
          </ExternalLink>
          .
        </p>
      </Section>

      <Section id="education" title="Education" index={4}>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="font-mono font-medium">
            <LinkSchools text={education.school} variant="title" />
          </h3>
          <Dates start={education.start} end={education.end} />
        </div>
        <p className="text-sm text-[var(--secondary-text)]">{education.degree}</p>
        <ul className="mt-3 space-y-1.5 text-[15px]">
          {education.details.map((detail) => (
            <li key={detail} className="relative pl-4 before:absolute before:left-0 before:text-[var(--secondary-text)] before:content-['–']">
              {detail}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills" index={5}>
        <table className="block w-full border-collapse text-[15px] sm:table">
          <tbody className="block sm:table-row-group">
            {skills.map((group) => (
              <tr key={group.label} className="block border-b border-[var(--border-color)] py-2 sm:table-row sm:border-0 sm:py-0">
                <th
                  scope="row"
                  className="block whitespace-nowrap text-left align-top font-mono font-medium sm:table-cell sm:border-b sm:border-[var(--border-color)] sm:py-2 sm:pl-0 sm:pr-3"
                >
                  {group.label}
                </th>
                <td className="mt-0.5 block align-top sm:mt-0 sm:table-cell sm:border-b sm:border-[var(--border-color)] sm:px-3 sm:py-2">
                  {group.items.join(', ')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <footer className="mt-20 flex flex-col gap-3 border-t border-[var(--border-color)] pt-6 text-sm text-[var(--secondary-text)] sm:flex-row sm:items-baseline sm:justify-between">
        <p className="font-mono">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {profile.links.map((link) => (
            <ExternalLink key={link.label} href={link.href}>
              {link.label}
            </ExternalLink>
          ))}
        </nav>
      </footer>
    </main>
  );
}
