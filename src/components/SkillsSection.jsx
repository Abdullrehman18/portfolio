const skills = [
  { area: "Web", items: "HTML, CSS, JavaScript, React, Bootstrap, WordPress" },
  { area: "Programming", items: "Python, Java, C#" },
  { area: "Games and 3D", items: "Unity, Blender, 3D modeling" },
  { area: "Design", items: "Figma, Adobe Photoshop" },
  { area: "Everyday tools", items: "Git, GitHub, VS Code, MS Office" },
  { area: "Music", items: "Production in FL Studio" },
];

export const SkillsSection = () => (
  <section id="skills" data-shot="skills" className="chapter" aria-labelledby="skills-title">
    <div className="panel">
      <h2 id="skills-title" className="panel-title">
        Skills
      </h2>
      <dl className="divide-y divide-border">
        {skills.map(({ area, items }) => (
          <div key={area} className="py-3 first:pt-0 last:pb-0">
            <dt className="font-bold">{area}</dt>
            <dd className="mt-0.5 leading-relaxed text-muted-foreground">{items}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
