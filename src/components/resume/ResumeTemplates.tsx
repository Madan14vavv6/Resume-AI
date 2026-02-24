"use client";

import { ResumeData } from "@/lib/resumeStore";
import { TemplateType, ColorTheme, colorThemes } from "@/lib/templateStore";

interface ResumeTemplateProps {
  data: ResumeData;
  template: TemplateType;
  colorTheme: ColorTheme;
}

// Classic Template - Traditional single-column, serif headings, horizontal rules
function ClassicTemplate({ data, colorTheme }: { data: ResumeData; colorTheme: ColorTheme }) {
  const accentColor = colorThemes[colorTheme].hex;

  return (
    <div className="font-serif text-black">
      {/* Resume Header - Use div instead of header to avoid print CSS hiding */}
      <div className="resume-header text-center border-b-2 pb-6 mb-6" style={{ borderColor: accentColor }}>
        <h1 className="text-3xl font-medium tracking-tight mb-2">
          {data.personalInfo.name || "Your Name"}
        </h1>
        <div className="text-sm text-black/70 flex flex-wrap justify-center gap-x-4 gap-y-1">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
        </div>
        <div className="text-sm text-black/70 flex flex-wrap justify-center gap-x-4 gap-y-1 mt-1">
          {data.links.github && <span>{data.links.github}</span>}
          {data.links.linkedin && <span>{data.links.linkedin}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <section className="mb-6">
          <h2 className="text-sm font-medium uppercase tracking-widest border-b pb-1 mb-3" style={{ borderColor: accentColor }}>
            Professional Summary
          </h2>
          <p className="text-black/80 leading-relaxed">{data.summary}</p>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-medium uppercase tracking-widest border-b pb-1 mb-4" style={{ borderColor: accentColor }}>
            Experience
          </h2>
          <div className="space-y-4">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-medium text-lg">{exp.title || "Job Title"}</h3>
                  <span className="text-sm text-black/60">{exp.startDate} — {exp.endDate || "Present"}</span>
                </div>
                <div className="text-black/70">{exp.company}{exp.location && `, ${exp.location}`}</div>
                {exp.description && <p className="mt-2 text-black/80 leading-relaxed">{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-medium uppercase tracking-widest border-b pb-1 mb-4" style={{ borderColor: accentColor }}>
            Education
          </h2>
          <div className="space-y-3">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-medium text-lg">{edu.school || "School"}</h3>
                  <span className="text-sm text-black/60">{edu.startDate} — {edu.endDate}</span>
                </div>
                <div className="text-black/70">{edu.degree}{edu.field && ` in ${edu.field}`}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-medium uppercase tracking-widest border-b pb-1 mb-4" style={{ borderColor: accentColor }}>
            Projects
          </h2>
          <div className="space-y-4">
            {data.projects.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <h3 className="font-medium text-lg">{proj.name || "Project Name"}</h3>
                {proj.description && <p className="mt-1 text-black/80 leading-relaxed">{proj.description}</p>}
                {proj.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {proj.techStack.map((tech) => (
                      <span key={tech} className="px-2 py-0.5 bg-black/5 rounded text-xs text-black/70">{tech}</span>
                    ))}
                  </div>
                )}
                {(proj.liveUrl || proj.githubUrl) && (
                  <div className="flex flex-wrap gap-4 mt-2 text-sm text-black/60">
                    {proj.liveUrl && <span>Live: {proj.liveUrl}</span>}
                    {proj.githubUrl && <span>GitHub: {proj.githubUrl}</span>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <section>
          <h2 className="text-sm font-medium uppercase tracking-widest border-b pb-1 mb-4" style={{ borderColor: accentColor }}>
            Technical Skills ({data.skills.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span key={skill} className="px-3 py-1 bg-black/5 rounded-full text-sm text-black/80">{skill}</span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// Modern Template - Two-column with colored sidebar
function ModernTemplate({ data, colorTheme }: { data: ResumeData; colorTheme: ColorTheme }) {
  const accentColor = colorThemes[colorTheme].hex;

  return (
    <div className="flex min-h-[800px]">
      {/* Sidebar */}
      <aside className="w-1/3 p-6 text-white" style={{ backgroundColor: accentColor }}>
        {/* Name */}
        <h1 className="text-2xl font-bold mb-1 break-words">{data.personalInfo.name || "Your Name"}</h1>
        <p className="text-white/80 text-sm mb-6">{data.personalInfo.location}</p>

        {/* Contact */}
        <div className="mb-6 space-y-2 text-sm">
          {data.personalInfo.email && <div className="text-white/90 break-words">{data.personalInfo.email}</div>}
          {data.personalInfo.phone && <div className="text-white/90">{data.personalInfo.phone}</div>}
          {data.links.github && <div className="text-white/90 break-words">{data.links.github}</div>}
          {data.links.linkedin && <div className="text-white/90 break-words">{data.links.linkedin}</div>}
        </div>

        {/* Skills in sidebar */}
        {data.skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 border-b border-white/30 pb-1">Skills ({data.skills.length})</h2>
            <div className="flex flex-wrap gap-1">
              {data.skills.map((skill) => (
                <span key={skill} className="px-2 py-0.5 bg-white/20 rounded text-xs">{skill}</span>
              ))}
            </div>
          </div>
        )}

        {/* Education in sidebar */}
        {data.education.length > 0 && (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 border-b border-white/30 pb-1">Education</h2>
            <div className="space-y-3 text-sm">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="font-medium">{edu.school}</div>
                  <div className="text-white/80">{edu.degree}</div>
                  <div className="text-white/60 text-xs">{edu.startDate} — {edu.endDate}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="w-2/3 p-6 bg-white">
        {/* Summary */}
        {data.summary && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: accentColor }}>Professional Summary</h2>
            <p className="text-black/80 leading-relaxed">{data.summary}</p>
          </section>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: accentColor }}>Experience</h2>
            <div className="space-y-4">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <h3 className="font-bold text-black">{exp.title || "Job Title"}</h3>
                  <div className="text-sm text-black/70">{exp.company}{exp.location && `, ${exp.location}`}</div>
                  <div className="text-xs text-black/50 mb-1">{exp.startDate} — {exp.endDate || "Present"}</div>
                  {exp.description && <p className="text-sm text-black/80 leading-relaxed">{exp.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: accentColor }}>Projects</h2>
            <div className="space-y-4">
              {data.projects.map((proj) => (
                <div key={proj.id} className="break-inside-avoid">
                  <h3 className="font-bold text-black">{proj.name || "Project Name"}</h3>
                  {proj.description && <p className="text-sm text-black/80 leading-relaxed mt-1">{proj.description}</p>}
                  {proj.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {proj.techStack.map((tech) => (
                        <span key={tech} className="px-2 py-0.5 bg-black/5 rounded text-xs text-black/70">{tech}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

// Minimal Template - Clean, no borders, generous whitespace, sans-serif
function MinimalTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="font-sans text-black p-8">
      {/* Resume Header */}
      <div className="resume-header mb-12">
        <h1 className="text-4xl font-light tracking-tight mb-3">
          {data.personalInfo.name || "Your Name"}
        </h1>
        <div className="text-sm text-black/60 flex flex-wrap gap-x-6 gap-y-1">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
          {data.links.github && <span>{data.links.github}</span>}
          {data.links.linkedin && <span>{data.links.linkedin}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.summary && (
        <section className="mb-10">
          <p className="text-lg text-black/80 leading-relaxed max-w-2xl">{data.summary}</p>
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xs font-medium uppercase tracking-widest text-black/40 mb-6">Experience</h2>
          <div className="space-y-8">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-lg font-medium">{exp.title || "Job Title"}</h3>
                  <span className="text-sm text-black/50">{exp.startDate} — {exp.endDate || "Present"}</span>
                </div>
                <div className="text-black/60 mb-2">{exp.company}{exp.location && `, ${exp.location}`}</div>
                {exp.description && <p className="text-black/70 leading-relaxed">{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xs font-medium uppercase tracking-widest text-black/40 mb-6">Education</h2>
          <div className="space-y-6">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-lg font-medium">{edu.school || "School"}</h3>
                  <span className="text-sm text-black/50">{edu.startDate} — {edu.endDate}</span>
                </div>
                <div className="text-black/60">{edu.degree}{edu.field && ` in ${edu.field}`}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xs font-medium uppercase tracking-widest text-black/40 mb-6">Projects</h2>
          <div className="space-y-6">
            {data.projects.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <h3 className="text-lg font-medium mb-1">{proj.name || "Project Name"}</h3>
                {proj.description && <p className="text-black/70 leading-relaxed mb-2">{proj.description}</p>}
                {proj.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-2 text-sm text-black/50">
                    {proj.techStack.join(" • ")}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <section>
          <h2 className="text-xs font-medium uppercase tracking-widest text-black/40 mb-6">Technical Skills ({data.skills.length})</h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-black/70">
            {data.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export function ResumeTemplate({ data, template, colorTheme }: ResumeTemplateProps) {
  if (template === "modern") {
    return <ModernTemplate data={data} colorTheme={colorTheme} />;
  }

  if (template === "minimal") {
    return <MinimalTemplate data={data} />;
  }

  return <ClassicTemplate data={data} colorTheme={colorTheme} />;
}
