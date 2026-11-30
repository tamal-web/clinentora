import Container from "@/components/container";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import { Linkedin, Mail } from "lucide-react";

const teamMembers = [
  {
    name: "Sukhmanjeet Singh",
    title: "Partner",
    // title: "Co-Founder & Chief Executive Officer",
    avatar: "/images/common/members/sukhman.webp",
    email: "sukhman@clinentora.com",
    linkedin: "https://linkedin.com/in/sukhmanjeet-singh-642a63258",
    bio: "Leads Clinentora's product vision and firm relationships. Responsible for strategy, partnerships, and ensuring the platform solves the real operational problems of legal practice.",
  },
  {
    name: "Tamal Krishna Chhabra",
    title: "Partner",
    // title: "Co-Founder & Chief Technology Officer",
    avatar: "/images/common/members/tamal.webp",
    email: "tamal@clinentora.com",
    linkedin: "https://linkedin.com/in/tamalkrishn",
    bio: "Leads the architecture and engineering behind Clinentora's document intelligence engine, multi-domain rules system, and security infrastructure.",
  },
  {
    name: "Karol Wilder",
    title: "Legal Docketing Advisor",
    avatar: "/images/common/members/karol.webp",
    linkedin: "https://linkedin.com/in/karol-wilder-b521ab103",
    bio: "35+ years of docketing and paralegal experience across major pharmaceutical and life sciences companies, including Eli Lilly, Bayer, MilliporeSigma, and Pfizer.",
  },
];

const TeamGrid = () => {
  return (
    <section className="md:py-20 xl:py-24 py-12">
      <Container className="space-y-16 md:space-y-20">
        {/* Header */}
        <StaggerContainer className="text-center max-w-2xl mx-auto">
          <AnimateOnView blur>
            <h2 className="h2 text-foreground md:mb-5 mb-3">
              The Team Behind Clinentora
            </h2>
          </AnimateOnView>
          <AnimateOnView blur delay={0.1}>
            <p className="text-muted-foreground">
              Built by practitioners who spoke directly with attorneys,
              docketing specialists, and paralegals about where existing tools
              consistently fell short.
            </p>
          </AnimateOnView>
        </StaggerContainer>

        {/* Team Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {teamMembers.map((member, index) => (
            <AnimateOnView
              key={index}
              delay={index * 0.1}
              className="rounded-3xl bg-card border border-border flex flex-col overflow-hidden transition-all duration-300 hover:border-white/10 group"
            >
              {/* Avatar — full-width portrait */}
              <div className="w-full aspect-[4/3] overflow-hidden relative bg-secondary">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Info */}
              <div className="flex flex-col flex-1 p-6 gap-4">
                <div>
                  <h3 className="text-white font-semibold text-base leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 leading-snug">
                    {member.title}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {member.bio}
                </p>

                {/* Links */}
                <div className="flex items-center gap-3 pt-3 border-t border-border mt-auto">
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-white transition-colors"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate">{member.email}</span>
                    </a>
                  )}
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors flex-shrink-0"
                    aria-label={`${member.name} on LinkedIn`}
                  >
                    <Linkedin className="w-3.5 h-3.5 text-white/70" />
                  </a>
                </div>
              </div>
            </AnimateOnView>
          ))}
        </div>

        {/* Co-founders quote */}
        <AnimateOnView blur delay={0.2}>
          <blockquote className="text-center max-w-2xl mx-auto border border-border rounded-3xl p-8 bg-card relative overflow-hidden">
            {/* Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-primary/10 blur-[60px] rounded-full pointer-events-none" />
            <p className="text-base text-muted-foreground italic leading-relaxed mb-4 relative">
              "We built Clinentora because we kept hearing the same thing from
              attorneys across every kind of practice: the tools they had were
              either too narrow, or still required too much manual work. We
              built the platform we wished existed."
            </p>
            <cite className="text-sm text-white font-medium not-italic relative">
              — Clinentora Co-Founders
            </cite>
          </blockquote>
        </AnimateOnView>
      </Container>
    </section>
  );
};

export default TeamGrid;
