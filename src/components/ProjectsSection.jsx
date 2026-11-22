import { ExternalLink, Github } from "lucide-react";

const chapters = [
  {
    shot: "web",
    title: "Websites",
    projects: [
      {
        title: "Tooth Gems PK",
        description:
          "A store website for my father's tooth gems business, with a product showcase and payment setup.",
        tools: "HTML, CSS, e-commerce",
        image: "/projects/tooth-gems.png",
      },
      {
        title: "Ariel Tabak BJJ",
        description: "A landing page for jiu-jitsu coaching, with a coaching form and light and dark themes.",
        tools: "Next.js, TypeScript, Tailwind CSS",
        live: "https://ariel-tabak.vercel.app",
        code: "https://github.com/Abdullrehman18/ariel-tabak",
      },
    ],
  },
  {
    shot: "games",
    title: "Games",
    projects: [
      {
        title: "Retro Shooter",
        description: "A fast first-person shooter with a custom weapon system and an old-school HUD.",
        tools: "Unity, C#",
        image: "/projects/retro-shooter.png",
      },
      {
        title: "Horror Escape",
        description: "A horror game with no weapons, dark visuals and an unsettling soundtrack.",
        tools: "Unity, C#",
        image: "/projects/horrorgame.png",
      },
      {
        title: "Decrypt-X",
        description: "A text-based puzzle game that teaches computing through ciphers.",
        tools: "Python",
        image: "/projects/decrypter.jpg",
        code: "https://github.com/Abdullrehman18/Decrypt-X",
      },
    ],
  },
  {
    shot: "software",
    title: "Software",
    projects: [
      {
        title: "SecureVault",
        description:
          "A desktop app that encrypts and decrypts a folder of files with AES, using background threads so the window stays responsive.",
        tools: "Java, Swing",
        code: "https://github.com/Abdullrehman18/SecureVault",
      },
      {
        title: "Desktop Calculator",
        description: "My first packaged Windows app: a dark-themed calculator with its own installer.",
        tools: "Python, ttkbootstrap",
        code: "https://github.com/Abdullrehman18/My-first-calulator-setup",
      },
    ],
  },
];

export const ProjectsSection = () => (
  <div id="work">
    {chapters.map(({ shot, title, projects }) => (
      <section key={shot} id={shot} data-shot={shot} className="chapter" aria-labelledby={`${shot}-title`}>
        <div className="panel">
          <h2 id={`${shot}-title`} className="panel-title">
            {title}
          </h2>
          <ul className="divide-y divide-border">
            {projects.map((project) => (
              <li key={project.title} className="py-4 first:pt-0 last:pb-0">
                {project.image && (
                  <img src={project.image} alt="" loading="lazy" className="fallback-image" />
                )}
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="mt-1 leading-relaxed">{project.description}</p>
                <p className="mt-1 text-sm text-muted-foreground">{project.tools}</p>
                {(project.live || project.code) && (
                  <div className="flex flex-wrap gap-x-5">
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-link">
                        <ExternalLink size={17} aria-hidden="true" />
                        Visit site<span className="sr-only">: {project.title}</span>
                      </a>
                    )}
                    {project.code && (
                      <a href={project.code} target="_blank" rel="noopener noreferrer" className="text-link">
                        <Github size={17} aria-hidden="true" />
                        View on GitHub<span className="sr-only">: {project.title}</span>
                      </a>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    ))}
  </div>
);
