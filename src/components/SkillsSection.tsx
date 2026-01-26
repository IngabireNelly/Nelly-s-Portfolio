const technicalSkills = [
  { name: 'JavaScript (ES6+)', level: 90 },
  { name: 'TypeScript', level: 85 },
  { name: 'React', level: 90 },
  { name: 'Node.js', level: 85 },
  { name: 'Next.js', level: 80 },
  { name: 'PostgreSQL', level: 75 },
  { name: 'Redux', level: 80 },
  { name: 'Git & GitHub', level: 90 },
];

const softSkills = [
  'Critical Thinking',
  'Problem-Solving',
  'Mentoring',
  'Analytical Reasoning',
  'Collaboration',
  'Communication',
];

const languages = [
  { name: 'English', level: 'Fluent' },
  { name: 'Kinyarwanda', level: 'Native' },
  { name: 'French', level: 'Beginner' },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding bg-secondary/50">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-accent font-medium mb-3">My Expertise</p>
          <h2 className="text-3xl lg:text-4xl font-bold">Skills & Technologies</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Technical Skills */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold mb-6">Technical Skills</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {technicalSkills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="bg-card p-4 rounded-xl border border-border"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-muted-foreground text-sm">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills & Languages */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-6">Soft Skills</h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-card border border-border rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-6">Languages</h3>
              <div className="space-y-3">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex justify-between items-center p-3 bg-card border border-border rounded-xl"
                  >
                    <span className="font-medium">{lang.name}</span>
                    <span className="text-sm text-accent font-medium">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
