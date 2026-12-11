import { useRef } from 'react';
import {
  imgAlluraMobile,
  imgImage14,
  imgImage15,
  imgImage16,
  imgImage17,
} from '../assetsMap';
import SectionHeader from '../components/SectionHeader';
import { gsap, useGsapScope } from '../lib/gsap';

const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Empathise',
    items: ['Logo exploration', 'UX research', 'User interviews', 'Online survey'],
  },
  {
    step: '02',
    title: 'Define',
    items: ['Problem statement', 'Empathy map', 'User personas', 'Pain points', 'User goals'],
  },
  {
    step: '03',
    title: 'Ideate',
    items: ['Brainstorming', 'Feature list', 'Flow chart'],
  },
  {
    step: '04',
    title: 'Design',
    items: ['Wireframes', 'Lo-Fi design', 'Hi-Fi design', 'Interactive prototype'],
  },
  {
    step: '05',
    title: 'Test & Validate',
    items: ['Usability testing'],
  },
];

const TOOLS = [
  { name: 'Figma', src: imgImage14 },
  { name: 'Adobe Illustrator', src: imgImage15 },
  { name: 'Google Docs', src: imgImage16 },
  { name: 'Google Forms', src: imgImage17 },
];

export default function OverviewAndResearchSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapScope(sectionRef, () => {
    gsap.from('[data-gsap="meta-item"]', {
      opacity: 0,
      y: 16,
      duration: 0.45,
      stagger: 0.07,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '[data-gsap="meta-strip"]',
        start: 'top 85%',
        once: true,
      },
    });

    gsap.utils.toArray<HTMLElement>('[data-gsap="reveal-block"]').forEach((block) => {
      gsap.from(block, {
        opacity: 0,
        y: 20,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: block,
          start: 'top 85%',
          once: true,
        },
      });
    });

    gsap.from('[data-gsap="research-card"]', {
      opacity: 0,
      y: 22,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '[data-gsap="research-grid"]',
        start: 'top 82%',
        once: true,
      },
    });

    gsap.from('[data-gsap="process-step"]', {
      opacity: 0,
      y: 20,
      duration: 0.45,
      stagger: 0.09,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '[data-gsap="process-grid"]',
        start: 'top 82%',
        once: true,
      },
    });
  });

  return (
    <section ref={sectionRef} className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-[#1f2430]/10 flex flex-col gap-20">
      {/* Unified Project Metadata Strip */}
      <div
        id="overview"
        data-gsap="meta-strip"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10"
        data-node-id="1:17862"
      >
        <div data-gsap="meta-item" className="flex flex-col gap-1.5">
          <span className="font-mono-meta text-xs tracking-[0.01em] text-[#717784]">Role</span>
          <p className="text-sm sm:text-base font-semibold text-[#1f2430]" data-node-id="1:17865">
            Brand Identity, UX Researcher, UI/UX Designer
          </p>
        </div>
        <div data-gsap="meta-item" className="flex flex-col gap-1.5">
          <span className="font-mono-meta text-xs tracking-[0.01em] text-[#717784]">Duration</span>
          <p className="text-sm sm:text-base font-semibold text-[#1f2430]">July &ndash; August 2026</p>
        </div>
        <div data-gsap="meta-item" className="flex flex-col gap-1.5">
          <span className="font-mono-meta text-xs tracking-[0.01em] text-[#717784]">Target Market</span>
          <p className="text-sm sm:text-base font-semibold text-[#1f2430]">Nigeria (Inter-state &amp; Local)</p>
        </div>
        <div data-gsap="meta-item" className="flex flex-col gap-2" data-node-id="1:17866">
          <span className="font-mono-meta text-xs tracking-[0.01em] text-[#717784]">Tools Used</span>
          <div className="flex items-center gap-3">
            {TOOLS.map((tool) => (
              <div
                key={tool.name}
                title={tool.name}
                className="size-8 rounded-xl bg-[#fff7db] border border-[#1f2430]/10 p-1.5 flex items-center justify-center"
              >
                <img alt={tool.name} className="size-full object-contain" src={tool.src} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Overview */}
      <div data-gsap="reveal-block" className="flex flex-col gap-6" data-node-id="1:17858">
        <SectionHeader
          chapter="01 / Overview"
          title="Project Overview"
        />
        <div className="flex flex-col gap-4 case-prose" data-node-id="1:17861">
          <p>
            <strong className="font-semibold text-[#1f2430]">REDI</strong> provides quick, efficient, and cost-effective courier services.
          </p>
          <p>
            As remote work and digital commerce continue to grow, many individuals and traders no longer have the time to personally drive across town to collect or deliver items. Recognising this need, REDI was conceived to offer reliable, home-based parcel pickup and delivery.
          </p>
          <p>
            The mobile application enables users across Nigeria to book courier services from the comfort of their homes or offices, confident that their packages are handled by verified, trustworthy riders.
          </p>
          <p>
            Designed with an approachable, low-friction interface, REDI serves both tech-savvy professionals and first-time smartphone users, offering real-time package tracking alongside flexible payment options.
          </p>
        </div>
      </div>

      {/* Research Background, Problem, Target Audience & Goal */}
      <div id="research" className="flex flex-col gap-14" data-node-id="1:17872">
        <SectionHeader
          chapter="02 / Discovery"
          title="Research Background"
        />

        <div className="flex flex-col gap-4 case-prose" data-node-id="1:17876">
          <p>
            REDI is a mobile platform that empowers both individuals and businesses to send and receive parcels effortlessly.
          </p>
          <p>
            In today&rsquo;s economy, dependable logistics is essential for smooth business operations, saving both time and money. Globally, supply chain and last-mile delivery have evolved into one of the fastest-growing sectors, requiring thoughtful digital workflows from pickup through final drop-off.
          </p>
        </div>

        {/* Aligned 3-Column Grid: The Problem, Target Audience & The Goal */}
        <div data-gsap="research-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <div data-gsap="research-card" className="p-6 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 flex flex-col gap-3" data-node-id="1:17877">
            <h3 className="font-display font-bold text-lg text-[#1f2430]" data-node-id="1:17878">
              The Problem
            </h3>
            <p className="text-base leading-relaxed text-[#4a505c]" data-node-id="1:17880">
              With shifting work habits and post-COVID-19 expectations, people increasingly need to stay at home or focus on their businesses while having items delivered safely to a pre-arranged destination, with full assurance that their packages are handled securely.
            </p>
          </div>

          <div data-gsap="research-card" className="p-6 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 flex flex-col gap-4" data-node-id="1:17881">
            <h3 className="font-display font-bold text-lg text-[#1f2430]" data-node-id="1:17882">
              Target Audience
            </h3>
            <p className="text-base text-[#4a505c] leading-relaxed">
              REDI is a Nigeria-based courier service provider supporting local and inter-state deliveries for:
            </p>
            <ul className="grid grid-cols-2 gap-2.5 text-sm font-medium text-[#1f2430]" data-node-id="1:17884">
              {['Business owners', 'Individuals', 'Remote workers', 'Companies'].map((group) => (
                <li
                  key={group}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#fff7db] border border-[#1f2430]/10"
                >
                  <span className="size-1.5 rounded-full bg-[#0a46a8] shrink-0" aria-hidden="true" />
                  <span>{group}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-gsap="research-card" className="p-6 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 flex flex-col justify-between gap-4" data-node-id="1:17885">
            <div className="flex flex-col gap-3">
              <h3 className="font-display font-bold text-lg text-[#1f2430]" data-node-id="1:17886">
                The Goal
              </h3>
              <p className="text-base leading-relaxed text-[#4a505c]" data-node-id="1:17888">
                Connect individuals and business owners with verified parcel delivery companies and riders for door-to-door deliveries at transparent, affordable prices, eliminating uncertainty and reducing worry.
              </p>
            </div>
            <div className="w-36 self-end" data-node-id="1:17893">
              <img
                alt="Illustration of mobile parcel delivery tracking"
                className="w-full h-auto object-contain -scale-y-100 rotate-180"
                src={imgAlluraMobile}
              />
            </div>
          </div>
        </div>

        {/* My Design Process */}
        <div className="flex flex-col gap-6 pt-4" data-node-id="1:17889">
          <div className="flex flex-col gap-3 max-w-[68ch]">
            <h3 className="font-display font-bold text-2xl text-[#1f2430]" data-node-id="1:17890">
              My Design Process
            </h3>
            <p className="case-prose" data-node-id="1:17892">
              I conducted qualitative research to understand user behaviours, expectations, and friction points. Using Google Forms surveys and online interviews with target users, I synthesized key pain points into clear product requirements and a structured user flow.
            </p>
          </div>

          {/* Responsive 5-Stage Design Process Grid */}
          <ol data-gsap="process-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4" data-node-id="1:17894">
            {PROCESS_STAGES.map((stage) => (
              <li
                key={stage.step}
                data-gsap="process-step"
                className="p-5 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-meta text-xs font-semibold text-white bg-[#0a46a8] px-2.5 py-1 rounded-md">
                    {stage.step}
                  </span>
                  <span className="text-sm font-medium text-[#4a505c]" aria-hidden="true">
                    &rarr;
                  </span>
                </div>
                <h4 className="font-display font-bold text-lg text-[#0a46a8]">{stage.title}</h4>
                <ul className="flex flex-col gap-1.5 text-sm text-[#4a505c]">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 size-1 rounded-full bg-[#1f2430]/40 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
