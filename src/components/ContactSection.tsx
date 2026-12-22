import ResumeLink from "@/components/ResumeLink";
import { PROFILE } from "@/data/portfolio";

const CHANNELS = [
  { label: "LinkedIn", value: PROFILE.linkedinHandle, href: PROFILE.linkedinUrl },
  { label: "GitHub", value: PROFILE.githubHandle, href: PROFILE.githubUrl },
  { label: "Availability", value: PROFILE.availability, href: null },
  { label: "Location", value: PROFILE.remoteNote, href: null },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-16 py-16 sm:py-24 lg:py-28 px-5 sm:px-8 bg-paper border-t border-rule"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-4xl sm:text-[44px] lg:text-[52px] font-medium leading-[1.08] text-ink mb-8 sm:mb-12">
          Contact
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <p className="font-display text-2xl sm:text-[28px] leading-tight font-medium text-ink mb-3">
              Let&apos;s work together.
            </p>
            <p className="font-sans text-[17px] text-ink-2 leading-relaxed max-w-[46ch] mb-8">
              Open to Senior Backend Engineer roles and distributed systems work. Reach out
              directly on LinkedIn.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="key-primary inline-flex items-center justify-center whitespace-nowrap"
              >
                Message on LinkedIn
              </a>
              <ResumeLink className="key-secondary inline-flex items-center justify-center whitespace-nowrap" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <dl className="divide-y divide-rule border-y border-rule">
              {CHANNELS.map((channel) => (
                <div
                  key={channel.label}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 text-base sm:text-[17px]"
                >
                  <dt className="font-sans text-[15px] text-muted shrink-0">{channel.label}</dt>
                  <dd className="sm:text-right">
                    {channel.href ? (
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-sans text-base sm:text-[17px] text-ink underline decoration-rule-2 underline-offset-4 hover:text-accent-text hover:decoration-accent-text transition-colors break-all"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      <span className="text-base sm:text-[17px] text-ink-2">{channel.value}</span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

    </section>
  );
}
