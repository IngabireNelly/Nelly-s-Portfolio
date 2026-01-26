import { Briefcase, GraduationCap, Award } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'Trainer — The Gym Preparatory Training',
    organization: 'TheGym Rwanda',
    location: 'Kigali, Rwanda',
    period: 'July 2023 – November 2023',
    description: [
      'Mentored trainees through a rigorous software development curriculum',
      'Assisted with coding, debugging, and architecture best practices',
      'Reviewed projects and conducted technical workshops',
    ],
  },
];

const education = [
  {
    degree: "Bachelor's Degree in Software Engineering",
    institution: 'Adventist University of Central Africa (AUCA)',
    location: 'Kigali, Rwanda',
    period: 'Expected Graduation: 2026',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Big Data',
      'Database Management Systems',
      'Software Project Management',
    ],
  },
];

const certifications = [
  {
    name: 'AI Career Essentials Certificate',
    issuer: 'ALX',
  },
  {
    name: 'Industry-Aligned Training',
    issuer: 'AUCA Innovation Center',
  },
  {
    name: 'Software Engineering Training',
    issuer: 'TheGym Rwanda',
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding bg-background">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-accent font-medium mb-3">My Journey</p>
          <h2 className="text-3xl lg:text-4xl font-bold">Experience & Education</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Experience & Education */}
          <div className="space-y-8">
            {/* Work Experience */}
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative pl-8 pb-8 border-l-2 border-accent/30 last:pb-0"
              >
                <div className="absolute -left-3 top-0 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                  <Briefcase className="w-3 h-3 text-accent-foreground" />
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border">
                  <span className="text-sm text-accent font-medium">{exp.period}</span>
                  <h3 className="text-xl font-semibold mt-2 mb-1">{exp.title}</h3>
                  <p className="text-muted-foreground mb-4">
                    {exp.organization} • {exp.location}
                  </p>
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            {/* Education */}
            {education.map((edu, index) => (
              <div
                key={index}
                className="relative pl-8 border-l-2 border-accent/30"
              >
                <div className="absolute -left-3 top-0 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                  <GraduationCap className="w-3 h-3 text-accent-foreground" />
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border">
                  <span className="text-sm text-accent font-medium">{edu.period}</span>
                  <h3 className="text-xl font-semibold mt-2 mb-1">{edu.degree}</h3>
                  <p className="text-muted-foreground mb-4">
                    {edu.institution} • {edu.location}
                  </p>
                  <div>
                    <p className="text-sm font-medium mb-2">Relevant Coursework:</p>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="text-xs px-3 py-1 bg-secondary rounded-full"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-accent" />
              Certifications & Training
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="p-5 bg-card border border-border rounded-xl card-hover"
                >
                  <h4 className="font-semibold mb-1">{cert.name}</h4>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
