const history = [
  {
    title: "Faculty, Web Development and Designing",
    place: "Computer Collegiate",
    period: "2024 to present",
  },
  {
    title: "3D Designing and Modeling",
    place: "Pioneer Techniques",
    period: "2023 to 2024",
  },
  {
    title: "BS Computer Science, second year",
    place: "Usman Institute of Technology",
    period: "February 2025 to present",
  },
];

export const AboutSection = () => (
  <section id="experience" data-shot="experience" className="chapter" aria-labelledby="experience-title">
    <div className="panel">
      <h2 id="experience-title" className="panel-title">
        Experience
      </h2>
      <p className="mb-5 leading-relaxed">
        I teach web development and design, and I have a background in 3D modeling.
      </p>
      <ol className="divide-y divide-border">
        {history.map(({ title, place, period }) => (
          <li key={title} className="py-4 last:pb-0">
            <h3 className="text-lg leading-snug font-bold">{title}</h3>
            <p className="mt-1">{place}</p>
            <p className="text-sm text-muted-foreground">{period}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
