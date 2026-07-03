import React from 'react';
import { MapPin, Briefcase, GraduationCap, Globe, ShieldQuestion, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ChallengeItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  examples: string[];
}

const challenges: ChallengeItem[] = [
  {
    icon: <MapPin className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
    title: 'Public Spaces & Transit',
    description: 'Streets, parks, and public transport networks present daily navigation hazards where security support is often sparse.',
    examples: [
      'Street harassment, stalking, or catcalling.',
      'Poorly lit sidewalks, bus stops, or pedestrian crossings.',
      'Inadequate transit security or lack of responsive help points.'
    ]
  },
  {
    icon: <Briefcase className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
    title: 'Workplaces',
    description: 'Professional settings can sometimes harbour subtle discrimination, hostile climates, or outright physical and verbal intimidation.',
    examples: [
      'Hostile work environments and verbal intimidation.',
      'Lack of clear or confidential HR reporting pathways.',
      'Late-night shifts without certified safety escort protocols.'
    ]
  },
  {
    icon: <GraduationCap className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
    title: 'Educational Institutions',
    description: 'Schools and universities should be safe havens, yet survivors frequently report campus peer harassment and systemic reporting gaps.',
    examples: [
      'Underreported campus assaults and peer-to-peer bullying.',
      'Inadequate campus lighting or emergency phone booth maintenance.',
      'Insufficient institutional legal representation and support.'
    ]
  },
  {
    icon: <Globe className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
    title: 'Online Environments',
    description: 'The expansion of the digital sphere has brought severe cybercrime risks, cyberstalking, and identity-targeted harassment.',
    examples: [
      'Cyberstalking, persistent unsolicited messaging, and threats.',
      'Doxxing and non-consensual sharing of personal private media.',
      'Impersonation accounts, identity theft, and online extortion.'
    ]
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-zinc-950 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-widest uppercase">
            Why Awareness Matters
          </h2>
          <h3 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Cultivating Safety, Standing in Power
          </h3>
          <div className="h-1 w-12 bg-purple-600 dark:bg-purple-500 mx-auto rounded-full" />
          <p className="text-zinc-600 dark:text-zinc-300 font-light leading-relaxed">
            Women’s safety awareness is not just about avoiding hazards; it is about reclaiming public, digital, and professional spaces with absolute confidence. When women are equipped with legal literacy, tactical situational awareness, and peer support networks, we foster an environment where safety is a guaranteed right, not a conditional privilege.
          </p>
        </div>

        {/* Intro Block: Grid of Key Points */}
        <div className="grid md:grid-cols-12 gap-8 items-center mb-16">
          <div className="md:col-span-6 space-y-5">
            <h4 className="text-xl font-bold text-zinc-900 dark:text-white">
              Addressing Systemic Challenges Together
            </h4>
            <p className="text-zinc-600 dark:text-zinc-300 leading-relaxed font-light text-sm">
              True safety awareness demands an honest examination of the daily realities women navigate. Traditional advice often places the entire burden of prevention on women themselves. Our philosophy focuses on holistic preparation—combining physical de-escalation, modern digital tools, community safety grids, and legal empowerment.
            </p>
            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-400 mt-1">
                  <ShieldQuestion className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Proactive Prevention</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Shifting focus from reaction to early situational awareness and boundary setting.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-1 rounded-full bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-400 mt-1">
                  <ShieldQuestion className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Legal Self-Defense</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Knowing standard legislation to seek institutional protection and demand immediate rights.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 bg-gradient-to-tr from-purple-500 to-pink-500 dark:from-purple-900/40 dark:to-pink-900/30 p-8 sm:p-10 rounded-3xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
            <div className="relative space-y-4">
              <span className="text-xs font-bold tracking-widest uppercase bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm inline-block">
                Core Initiative
              </span>
              <h5 className="text-2xl font-bold font-sans">Empowerment Over Fear</h5>
              <p className="text-purple-100 dark:text-purple-200 text-sm font-light leading-relaxed">
                "Safety is not the absence of danger, but the presence of confidence and capability." This awareness portal is built to shift the narrative from fear to preparation, fostering a culture of active self-agency.
              </p>
              <div className="pt-2">
                <a
                  href="#safety-tips"
                  className="inline-flex items-center gap-1.5 text-xs font-bold hover:gap-2.5 transition-all group"
                >
                  Explore Practical Safety Tips
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Challenge Cards Grid */}
        <h4 className="text-lg font-bold text-zinc-900 dark:text-white mb-8 text-center sm:text-left">
          Key Risk Areas & Daily Realities
        </h4>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" id="challenges-grid">
          {challenges.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-purple-50/50 dark:bg-zinc-900/40 border border-purple-100/50 dark:border-purple-950/10 hover:bg-white dark:hover:bg-zinc-900 hover:shadow-xl hover:shadow-purple-500/5 dark:hover:shadow-none hover:border-purple-200 dark:hover:border-purple-900/40 transition-all duration-300 flex flex-col justify-between"
              id={`challenge-card-${index}`}
            >
              <div className="space-y-4">
                <div className="p-3 w-fit rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h5 className="text-[15px] font-bold text-zinc-950 dark:text-white">
                  {item.title}
                </h5>
                <p className="text-[13px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              {/* Bullet Examples */}
              <ul className="mt-5 pt-4 border-t border-purple-100/40 dark:border-purple-950/20 space-y-1.5">
                {item.examples.map((ex, exIndex) => (
                  <li key={exIndex} className="text-[11px] text-zinc-500 dark:text-zinc-400 flex items-start gap-1.5 font-light">
                    <span className="text-purple-500 dark:text-purple-400 mt-1">•</span>
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
