import Image from "next/image";
import type { ReactNode } from "react";
import {
  aiNote,
  articles,
  contactNote,
  experience,
  intro,
  profileLinks,
  projects,
  skills,
  sourceUrl,
  type Link,
  type Project,
} from "@/content";

const nav = [
  { id: "works", label: "個人開発" },
  { id: "experience", label: "実務経験" },
  { id: "skills", label: "技術・ツール" },
];

function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-line py-14">
      <h2 id={`${id}-title`} className="mb-8 text-2xl font-bold tracking-wide">
        {title}
      </h2>
      {children}
    </section>
  );
}

function LinkButtons({ links }: { links: Link[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-3">
      {links.map((link) => (
        <li key={link.href}>
          <ExternalLink
            href={link.href}
            className="inline-flex items-center gap-1 rounded-md border border-accent px-4 py-2 text-sm font-medium text-accent no-underline transition-colors hover:bg-accent hover:text-white"
          >
            {link.label}
            <span aria-hidden="true">↗</span>
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}

function ProjectBlock({ project, children }: { project: Project; children?: ReactNode }) {
  return (
    <article aria-labelledby={`${project.id}-name`} className="mb-14 last:mb-0">
      <h3 id={`${project.id}-name`} className="text-xl font-bold">
        {project.name}
      </h3>
      <p className="mt-1 font-medium text-accent">{project.tagline}</p>

      <figure className="mt-5">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          className="h-auto w-full rounded-lg border border-line shadow-sm"
        />
        <figcaption className="mt-2 text-sm text-muted">{project.image.caption}</figcaption>
      </figure>

      <p className="mt-5">{project.summary}</p>

      {project.points.length > 0 && (
        <dl className="mt-5 space-y-3">
          {project.points.map((point) => (
            <div key={point.title} className="sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt className="font-bold">{point.title}</dt>
              <dd>{point.body}</dd>
            </div>
          ))}
        </dl>
      )}

      {project.note && <p className="mt-4 text-sm text-muted">{project.note}</p>}

      <p className="mt-5 text-sm text-muted">
        <span className="font-medium text-ink">使用技術：</span>
        {project.stack.join(" / ")}
      </p>

      <LinkButtons links={project.links} />
      {children}
    </article>
  );
}

export default function Home() {
  const [marumiesteam, ...otherProjects] = projects;

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-3">
          <a href="#top" className="font-bold text-ink no-underline">
            {intro.name}
          </a>
          <nav aria-label="ページ内">
            <ul className="flex gap-4 text-sm">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-muted no-underline hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-3xl px-5">
        <section aria-labelledby="intro-title" className="py-16">
          <p className="text-sm font-medium tracking-widest text-accent">{intro.role}</p>
          <h1 id="intro-title" className="mt-2 text-4xl font-bold">
            {intro.name}
          </h1>
          <div className="mt-6 space-y-4">
            {intro.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>

        <Section id="works" title="個人開発">
          <ProjectBlock project={marumiesteam}>
            <div className="mt-8 rounded-lg border border-line bg-white p-5">
              <h4 className="font-bold">実装と開発の進め方（Zenn）</h4>
              <p className="mt-1 text-sm text-muted">ソースコードは非公開のため、実装例と判断の背景を記事で公開しています。</p>
              <ul className="mt-4 space-y-3">
                {articles.map((article) => (
                  <li key={article.href}>
                    <ExternalLink href={article.href} className="font-medium text-accent underline">
                      {article.label}
                    </ExternalLink>
                    <p className="text-sm text-muted">{article.about}</p>
                  </li>
                ))}
              </ul>
            </div>
          </ProjectBlock>

          {otherProjects.map((project) => (
            <ProjectBlock key={project.id} project={project} />
          ))}

          <div className="mt-10">
            <h3 className="font-bold">個人開発でのAIの使い方</h3>
            <p className="mt-2">{aiNote}</p>
          </div>
        </Section>

        <Section id="experience" title="実務経験">
          <div className="space-y-8">
            {experience.map((item) => (
              <div key={item.title}>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <div className="mt-2 space-y-3">
                  {item.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="skills" title="技術・ツール">
          <table className="w-full border-collapse text-left text-sm">
            <caption className="sr-only">使用場面ごとの技術・ツール</caption>
            <tbody>
              {skills.map((row) => (
                <tr key={row.scene} className="block border-b border-line py-3 sm:table-row sm:py-0">
                  <th scope="row" className="block pr-4 align-top font-bold sm:table-cell sm:py-3 sm:whitespace-nowrap">
                    {row.scene}
                  </th>
                  <td className="block sm:table-cell sm:py-3">{row.items}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-10 text-sm">
          <ul className="flex gap-5">
            {profileLinks.map((link) => (
              <li key={link.href}>
                <ExternalLink href={link.href} className="font-medium text-accent underline">
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
          <p className="mt-4">{contactNote}</p>
          <p className="mt-6 text-muted">
            このページはNext.jsで作り、GitHub Pagesで公開しています。
            <ExternalLink href={sourceUrl} className="underline">
              ソースコード
            </ExternalLink>
          </p>
        </div>
      </footer>
    </>
  );
}
