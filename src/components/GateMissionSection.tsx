import React from 'react';
import { Compass, Flame, ShieldCheck } from 'lucide-react';

interface GateMissionSectionProps {
  brotherName: string;
}

const GATE_PILLARS = [
  {
    number: '01.',
    title: 'Daily Discipline',
    description:
      'Every early morning revision, every solved PYQ set, and every mock test you analyze builds quiet mastery.',
    Icon: ShieldCheck,
  },
  {
    number: '02.',
    title: 'Sharp Clarity',
    description:
      'Trust the fundamentals you have built from scratch. Calm logic under exam pressure is your greatest edge.',
    Icon: Compass,
  },
  {
    number: '03.',
    title: 'Unshakeable Grit',
    description:
      'Tough mock scores are just checkpoints, never verdicts. Keep showing up and let consistency speak.',
    Icon: Flame,
  },
];

export const GateMissionSection: React.FC<GateMissionSectionProps> = ({
  brotherName,
}) => {
  return (
    <section
      id="gate-mission"
      aria-label="GATE preparation dedication"
      className="relative overflow-hidden bg-gradient-to-b from-[#0A1020] via-[#0D1529] to-[#060911] text-white py-16 sm:py-24 border-y border-white/10"
    >
      {/* Subtle Ambient Accent Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#F5C451]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#10B981]/10 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#F5C451]">
            <span>Mission GATE</span>
            <span aria-hidden="true">·</span>
            <span>Dedicated to {brotherName}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white headline-balance leading-[1.12]">
            The Dream Is Big. So Is Our Faith In You.
          </h2>

          <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl">
            We see the late nights, the full notebooks, and the quiet sacrifices behind your GATE preparation. Whatever the next few months ask of you, know that your family is walking every mile beside you.
          </p>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GATE_PILLARS.map(({ number, title, description, Icon }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 bg-[#080D1A]/80 p-6 sm:p-7 space-y-4 hover:border-[#F5C451]/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#F5C451] tabular-nums">
                  {number}
                </span>
                <Icon className="w-4 h-4 text-[#F5C451]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white">
                {title}
              </h3>
              <p className="text-sm text-white/75 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>

        {/* Unconditional Support Pledge */}
        <div className="rounded-2xl border border-[#F5C451]/40 bg-gradient-to-r from-[#F5C451]/10 via-[#0B1222] to-[#0B1222] p-7 sm:p-10 space-y-5">
          <p className="text-xs font-mono text-[#F5C451]">
            Our Unconditional Promise
          </p>
          <blockquote className="font-display text-xl sm:text-2xl font-medium text-white leading-snug headline-balance max-w-4xl">
            “If you crack GATE with your dream rank, we will celebrate with all our hearts. And even if life asks for another attempt or takes you down a new road, one exam can never define your worth, {brotherName}.”
          </blockquote>
          <p className="text-sm text-white/80 leading-relaxed max-w-3xl">
            We are proud of who you are—your kindness, your courage, and your work ethic—long before any scorecard is published. Give your best, stay calm, and leave the rest to destiny.
          </p>
        </div>
      </div>
    </section>
  );
};
