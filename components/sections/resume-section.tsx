'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Download,
  Eye,
  Briefcase,
  GraduationCap,
  Code2,
  FolderGit2,
  User,
  ExternalLink,
} from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Reveal } from '@/components/ui/reveal';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteConfig } from '@/lib/site';

/* ── Reusable timeline item ── */
function TimelineItem({
  icon: Icon,
  iconColor,
  label,
  title,
  sub,
  period,
  children,
  delay = 0,
}: {
  icon: React.ElementType;
  iconColor: string;
  label?: string;
  title: string;
  sub: string;
  period: string;
  children?: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-6% 0px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -18 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-12 sm:pl-14"
    >
      {/* Icon */}
      <div
        className={`absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-xl ${iconColor}`}
      >
        <Icon className="h-4 w-4" />
      </div>

      {/* Content */}
      <div className="rounded-2xl border border-white/[0.07] bg-surface/40 p-4 sm:p-5 transition-all duration-300 hover:border-gold/20 hover:bg-surface/60">
        {label && (
          <span className="mb-2 inline-flex rounded-full border border-gold/20 bg-gold/[0.08] px-2.5 py-0.5 text-[9px] uppercase tracking-cinema text-gold">
            {label}
          </span>
        )}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h4 className="text-sm font-semibold text-white sm:text-base">{title}</h4>
            <p className="text-[12px] text-white/45">{sub}</p>
          </div>
          <span className="whitespace-nowrap rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-cinema text-white/35">
            {period}
          </span>
        </div>
        {children && <div className="mt-3">{children}</div>}
      </div>
    </motion.div>
  );
}

/* ── Skill pill group ── */
function SkillGroup({ title, skills }: { title: string; skills: string[] }) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-surface/40 p-4 sm:p-5">
      <h4 className="mb-3 text-[10px] font-semibold uppercase tracking-cinema text-gold/70">
        {title}
      </h4>
      <div className="flex flex-wrap gap-2">
        {skills.map((s) => (
          <span
            key={s}
            className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-[11px] text-white/65 transition-all duration-200 hover:border-gold/25 hover:bg-gold/[0.07] hover:text-white"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── Download / View CTA bar ── */
function ResumeCTA() {
  const { resumeUrl } = siteConfig;

  return (
    <Reveal>
      <div className="mb-12 flex flex-col items-start gap-4 rounded-2xl border border-gold/15 bg-gold/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="text-sm font-medium text-white">Anuj Bishnoi — Full Stack Developer</p>
          <p className="mt-0.5 text-[12px] text-white/40">
            1+ year experience · React · Node.js · MySQL · Docker
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {resumeUrl ? (
            <>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-white/70 transition-all duration-200 hover:border-gold/30 hover:bg-gold/[0.07] hover:text-white"
              >
                <Eye className="h-3.5 w-3.5" />
                View
              </a>
              <a
                href={resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-amber-400 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-cinema text-[#0A0A0A] shadow-gold transition-all duration-200 hover:scale-[1.03] hover:shadow-gold-lg"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
            </>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-5 py-2.5 text-[11px] uppercase tracking-cinema text-white/30">
              PDF coming soon
            </span>
          )}
        </div>
      </div>
    </Reveal>
  );
}

/* ── Main section ── */
export function ResumeSection() {
  return (
    <section id="resume" className="section-space">
      <Container>
        <Reveal>
          <SectionHeading
            label="Resume / CV"
            title={`Everything\nyou need to\nknow`}
            description="A full overview of my experience, skills, projects, and education — all in one place."
          />
        </Reveal>

        <div className="mt-12 sm:mt-16">
          <ResumeCTA />

          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12">

            {/* ── LEFT COLUMN ── */}
            <div className="flex flex-col gap-10">

              {/* Professional Summary */}
              <Reveal>
                <div>
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gold/15 text-gold">
                      <User className="h-4 w-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Professional Summary</h3>
                  </div>
                  <div className="rounded-2xl border border-white/[0.07] bg-surface/40 p-4 sm:p-5">
                    <p className="text-[13px] leading-relaxed text-white/60 sm:text-sm">
                      Full Stack Developer with 1+ year of experience building scalable web
                      applications and REST APIs using React.js, Node.js, Express.js, and MySQL.
                      Experienced in Docker, Kubernetes, CI/CD pipelines, WebSockets, Redis, and
                      background workers. Focused on delivering high-quality, production-ready
                      software with clean code and strong UI/UX.
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Experience */}
              <Reveal delay={0.05}>
                <div>
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Experience</h3>
                  </div>

                  <div className="relative space-y-4">
                    {/* Vertical line */}
                    <div className="absolute left-3.5 top-8 bottom-4 w-px bg-gradient-to-b from-gold/30 via-gold/10 to-transparent sm:left-3.5" />

                    <TimelineItem
                      icon={Briefcase}
                      iconColor="bg-amber-400/15 text-amber-400"
                      label="Current Role"
                      title="Full Stack Developer"
                      sub="Joxtel Tech Solution · Remote"
                      period="2025 – Present"
                      delay={0.08}
                    >
                      <ul className="space-y-1.5">
                        {[
                          'Developing full-stack web applications using React.js, Node.js, Express.js, and MySQL',
                          'Building responsive UIs, integrating REST APIs, and optimizing application performance',
                          'Contributing to the live Removalistnearme.au project using Git/GitHub',
                          'Implementing Docker & Kubernetes deployments with CI/CD pipelines',
                        ].map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2 text-[12px] text-white/55"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold/60" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </TimelineItem>
                  </div>
                </div>
              </Reveal>

              {/* Education */}
              <Reveal delay={0.1}>
                <div>
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-400/15 text-sky-400">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Education</h3>
                  </div>

                  <div className="relative space-y-4">
                    <div className="absolute left-3.5 top-8 bottom-4 w-px bg-gradient-to-b from-sky-400/30 via-sky-400/10 to-transparent" />

                    <TimelineItem
                      icon={GraduationCap}
                      iconColor="bg-sky-400/15 text-sky-400"
                      title="Master of Business Administration (MBA)"
                      sub="Indira Gandhi National Open University (IGNOU)"
                      period="2024 – Present"
                      delay={0.12}
                    >
                      <p className="text-[12px] text-white/40">Final Year · Distance Learning</p>
                    </TimelineItem>

                    <TimelineItem
                      icon={GraduationCap}
                      iconColor="bg-sky-400/15 text-sky-400"
                      title="Bachelor of Commerce (B.Com)"
                      sub="Chaudhary Devi Lal University, Sirsa, Haryana"
                      period="2021 – 2024"
                      delay={0.16}
                    >
                      <p className="text-[12px] text-white/40">Commerce · Graduated</p>
                    </TimelineItem>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* ── RIGHT COLUMN ── */}
            <div className="flex flex-col gap-10">

              {/* Skills */}
              <Reveal delay={0.05}>
                <div>
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-400/15 text-violet-400">
                      <Code2 className="h-4 w-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Technical Skills</h3>
                  </div>

                  <div className="space-y-3">
                    <SkillGroup
                      title="Languages"
                      skills={['JavaScript (ES6+)', 'TypeScript', 'Python', 'HTML5', 'CSS3']}
                    />
                    <SkillGroup
                      title="Frontend"
                      skills={[
                        'React.js',
                        'Next.js',
                        'Vite',
                        'Tailwind CSS',
                        'Bootstrap',
                        'EJS',
                        'Responsive Design',
                      ]}
                    />
                    <SkillGroup
                      title="Backend"
                      skills={[
                        'Node.js',
                        'Express.js',
                        'REST APIs',
                        'WebSockets',
                        'Background Workers',
                        'Auth & Authorization',
                      ]}
                    />
                    <SkillGroup
                      title="Databases"
                      skills={['MySQL', 'MongoDB', 'Redis']}
                    />
                    <SkillGroup
                      title="DevOps & Tools"
                      skills={['Docker', 'Kubernetes', 'CI/CD', 'Git', 'GitHub', 'Postman']}
                    />
                  </div>
                </div>
              </Reveal>

              {/* Projects */}
              <Reveal delay={0.1}>
                <div>
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-400">
                      <FolderGit2 className="h-4 w-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">Key Projects</h3>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        title: 'HRMS Pro',
                        desc: 'Full-stack Human Resource Management System with Admin Panel and Employee Portal — attendance, leave, payroll, and role-based dashboards.',
                        stack: ['Node.js', 'Express', 'MySQL', 'Docker', 'Kubernetes', 'CI/CD'],
                        accent: 'border-cyan-400/15 hover:border-cyan-400/30',
                        dot: 'bg-cyan-400',
                      },
                      {
                        title: 'WhatsApp Broadcast Pro',
                        desc: 'Bulk messaging platform for managing students, batches, templates, and campaigns with real-time delivery tracking.',
                        stack: ['React.js', 'Node.js', 'MySQL', 'WebSocket', 'Redis'],
                        accent: 'border-emerald-400/15 hover:border-emerald-400/30',
                        dot: 'bg-emerald-400',
                      },
                      {
                        title: 'Removalist Near Me',
                        desc: 'Live production frontend for an Australian moving services platform — responsive UI, REST API integration, and ongoing feature delivery.',
                        stack: ['React.js', 'Next.js', 'Tailwind CSS', 'REST APIs'],
                        accent: 'border-amber-400/15 hover:border-amber-400/30',
                        dot: 'bg-amber-400',
                        live: true,
                      },
                    ].map((proj, i) => (
                      <motion.div
                        key={proj.title}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-6% 0px' }}
                        transition={{
                          duration: 0.7,
                          delay: 0.12 + i * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`rounded-2xl border ${proj.accent} bg-surface/40 p-4 transition-all duration-300 sm:p-5`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className={`h-2 w-2 shrink-0 rounded-full ${proj.dot}`} />
                            <h4 className="text-sm font-semibold text-white">{proj.title}</h4>
                          </div>
                          {proj.live && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-green-500/25 bg-green-500/[0.07] px-2 py-0.5 text-[9px] uppercase tracking-cinema text-green-400">
                              <span className="h-1 w-1 rounded-full bg-green-400 glow-pulse" />
                              Live
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-[12px] leading-relaxed text-white/50">{proj.desc}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {proj.stack.map((t) => (
                            <span
                              key={t}
                              className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 text-[10px] text-white/45"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}

                    <a
                      href="#projects"
                      className="mt-2 inline-flex items-center gap-2 text-[11px] uppercase tracking-cinema text-gold/60 transition-colors hover:text-gold"
                    >
                      View full project showcase
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Bottom CTA */}
          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-col items-center gap-4 text-center sm:mt-16">
              <p className="text-sm text-white/40">
                Want to see the full resume as a PDF?
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {siteConfig.resumeUrl ? (
                  <>
                    <a
                      href={siteConfig.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-6 py-3 text-[11px] uppercase tracking-cinema text-white/70 transition-all duration-200 hover:border-gold/30 hover:bg-gold/[0.07] hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Resume
                    </a>
                    <a
                      href={siteConfig.resumeUrl}
                      download
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold to-amber-400 px-6 py-3 text-[11px] font-semibold uppercase tracking-cinema text-[#0A0A0A] shadow-gold transition-all duration-200 hover:scale-[1.03] hover:shadow-gold-lg"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download Resume
                    </a>
                  </>
                ) : (
                  <span className="text-[11px] text-white/25 uppercase tracking-cinema">
                    Resume PDF coming soon
                  </span>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
