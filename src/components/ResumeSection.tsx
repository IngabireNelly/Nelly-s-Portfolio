import { Download, GraduationCap, Briefcase, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ResumeSection = () => {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Ingabire_Nelly_Resume.pdf';
    link.download = 'Ingabire_Nelly_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const education = {
    degree: "Bachelor's Degree in Software Engineering",
    institution: "Adventist University of Central Africa (AUCA)",
    location: "Kigali, Rwanda",
    period: "Expected Graduation: 2026",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Big Data",
      "Probability, Statistics & Reliability",
      "Database Management Systems",
      "Software Project Management",
    ],
  };

  const experience = {
    title: "Trainer — The Gym Preparatory Training",
    company: "TheGym Rwanda",
    location: "Kigali, Rwanda",
    period: "July 2023 – November 2023",
    responsibilities: [
      "Mentored trainees through a rigorous software development curriculum",
      "Assisted with coding, debugging, and architecture",
      "Reviewed projects and conducted technical workshops",
    ],
  };

  const certifications = [
    "AUCA Innovation Center — Industry-Aligned Training",
    "TheGym Rwanda — Software Engineering Training",
    "ALX — AI Career Essentials Certificate",
  ];

  return (
    <section id="resume" className="section-padding bg-secondary/30">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="text-accent font-medium mb-3">My Background</p>
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Resume</h2>
          <Button
            onClick={handleDownloadResume}
            className="rounded-full px-8 py-6 bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <Download className="mr-2 h-5 w-5" />
            Download Resume (PDF)
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-semibold">Education</h3>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 card-hover">
              <h4 className="font-semibold text-lg mb-1">{education.degree}</h4>
              <p className="text-accent mb-1">{education.institution}</p>
              <p className="text-muted-foreground text-sm mb-4">
                {education.location} | {education.period}
              </p>
              <div>
                <p className="font-medium text-sm mb-2">Relevant Coursework:</p>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="flex items-center gap-3 mb-6 mt-10">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Award className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-semibold">Certifications</h3>
            </div>

            <div className="space-y-3">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-4 card-hover"
                >
                  <p className="font-medium">{cert}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-semibold">Experience</h3>
            </div>

            <div className="bg-card border border-border rounded-2xl p-6 card-hover">
              <h4 className="font-semibold text-lg mb-1">{experience.title}</h4>
              <p className="text-accent mb-1">{experience.company}</p>
              <p className="text-muted-foreground text-sm mb-4">
                {experience.location} | {experience.period}
              </p>
              <ul className="space-y-2">
                {experience.responsibilities.map((resp, index) => (
                  <li key={index} className="flex items-start gap-2 text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    {resp}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
