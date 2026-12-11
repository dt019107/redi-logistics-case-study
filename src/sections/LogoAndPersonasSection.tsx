import {
  img,
  imgAi1,
  imgEmoji,
  imgFrame,
  imgFrame1,
  imgGroup10,
  imgGroup11,
  imgGroup12,
  imgGroup13,
  imgGroup14,
  imgGroup15,
  imgGroup16,
  imgGroup17,
  imgGroup18,
  imgGroup19,
  imgGroup20,
  imgGroup21,
  imgGroup22,
  imgGroup32,
  imgGroup411,
  imgGroup8,
  imgGroup9,
  imgLine1,
  imgLineCopy,
  imgLineCopy1,
  imgLineCopy3,
  imgLineCopy4,
  imgLineCopy5,
  imgLineCopy6,
  imgVector10,
  imgVector100,
  imgVector101,
  imgVector102,
  imgVector103,
  imgVector104,
  imgVector105,
  imgVector106,
  imgVector107,
  imgVector108,
  imgVector109,
  imgVector11,
  imgVector110,
  imgVector111,
  imgVector112,
  imgVector113,
  imgVector114,
  imgVector115,
  imgVector116,
  imgVector117,
  imgVector118,
  imgVector119,
  imgVector12,
  imgVector120,
  imgVector121,
  imgVector122,
  imgVector123,
  imgVector124,
  imgVector125,
  imgVector126,
  imgVector127,
  imgVector128,
  imgVector129,
  imgVector13,
  imgVector130,
  imgVector131,
  imgVector132,
  imgVector133,
  imgVector134,
  imgVector135,
  imgVector136,
  imgVector137,
  imgVector138,
  imgVector139,
  imgVector14,
  imgVector140,
  imgVector141,
  imgVector142,
  imgVector143,
  imgVector144,
  imgVector145,
  imgVector146,
  imgVector147,
  imgVector148,
  imgVector149,
  imgVector15,
  imgVector150,
  imgVector151,
  imgVector152,
  imgVector153,
  imgVector154,
  imgVector155,
  imgVector156,
  imgVector157,
  imgVector158,
  imgVector159,
  imgVector16,
  imgVector160,
  imgVector161,
  imgVector162,
  imgVector163,
  imgVector164,
  imgVector165,
  imgVector166,
  imgVector167,
  imgVector168,
  imgVector169,
  imgVector17,
  imgVector170,
  imgVector171,
  imgVector172,
  imgVector173,
  imgVector174,
  imgVector175,
  imgVector176,
  imgVector177,
  imgVector178,
  imgVector179,
  imgVector18,
  imgVector180,
  imgVector181,
  imgVector182,
  imgVector183,
  imgVector184,
  imgVector185,
  imgVector186,
  imgVector187,
  imgVector188,
  imgVector189,
  imgVector19,
  imgVector190,
  imgVector191,
  imgVector192,
  imgVector193,
  imgVector194,
  imgVector195,
  imgVector196,
  imgVector197,
  imgVector198,
  imgVector199,
  imgVector20,
  imgVector200,
  imgVector201,
  imgVector202,
  imgVector203,
  imgVector204,
  imgVector205,
  imgVector206,
  imgVector207,
  imgVector208,
  imgVector209,
  imgVector21,
  imgVector210,
  imgVector211,
  imgVector212,
  imgVector213,
  imgVector214,
  imgVector215,
  imgVector216,
  imgVector217,
  imgVector218,
  imgVector219,
  imgVector22,
  imgVector220,
  imgVector221,
  imgVector222,
  imgVector223,
  imgVector224,
  imgVector225,
  imgVector226,
  imgVector227,
  imgVector228,
  imgVector229,
  imgVector23,
  imgVector230,
  imgVector231,
  imgVector232,
  imgVector233,
  imgVector234,
  imgVector235,
  imgVector236,
  imgVector237,
  imgVector238,
  imgVector239,
  imgVector24,
  imgVector240,
  imgVector241,
  imgVector242,
  imgVector243,
  imgVector244,
  imgVector245,
  imgVector246,
  imgVector247,
  imgVector248,
  imgVector249,
  imgVector25,
  imgVector250,
  imgVector251,
  imgVector252,
  imgVector253,
  imgVector254,
  imgVector26,
  imgVector27,
  imgVector28,
  imgVector29,
  imgVector30,
  imgVector31,
  imgVector32,
  imgVector33,
  imgVector34,
  imgVector35,
  imgVector36,
  imgVector37,
  imgVector38,
  imgVector39,
  imgVector4,
  imgVector40,
  imgVector41,
  imgVector42,
  imgVector43,
  imgVector44,
  imgVector45,
  imgVector46,
  imgVector47,
  imgVector48,
  imgVector49,
  imgVector5,
  imgVector50,
  imgVector51,
  imgVector52,
  imgVector53,
  imgVector54,
  imgVector55,
  imgVector56,
  imgVector57,
  imgVector58,
  imgVector59,
  imgVector6,
  imgVector60,
  imgVector61,
  imgVector62,
  imgVector63,
  imgVector64,
  imgVector65,
  imgVector66,
  imgVector67,
  imgVector68,
  imgVector69,
  imgVector7,
  imgVector70,
  imgVector71,
  imgVector72,
  imgVector73,
  imgVector74,
  imgVector75,
  imgVector76,
  imgVector77,
  imgVector78,
  imgVector79,
  imgVector8,
  imgVector80,
  imgVector81,
  imgVector82,
  imgVector83,
  imgVector84,
  imgVector85,
  imgVector86,
  imgVector87,
  imgVector88,
  imgVector89,
  imgVector9,
  imgVector90,
  imgVector91,
  imgVector92,
  imgVector93,
  imgVector94,
  imgVector95,
  imgVector96,
  imgVector97,
  imgVector98,
  imgVector99,
} from '../assetsMap';
import { useRef, useState } from 'react';
import ResponsiveCanvasFrame from '../components/ResponsiveCanvasFrame';
import SectionHeader from '../components/SectionHeader';
import ScreenLightbox from '../components/ScreenLightbox';
import { gsap, useGsapScope } from '../lib/gsap';

interface PersonaData {
  name: string;
  age: number;
  occupation: string;
  location: string;
  hobbies: string;
  photo: string;
  photoFlip?: boolean;
  bio: string[];
  personality: { left: string; right: string; value: number }[];
  goals: string[];
  painPoints: string[];
}

const PERSONAS: PersonaData[] = [
  {
    name: 'Mr. Nice Nwarine',
    age: 30,
    occupation: 'Business Owner',
    location: 'Aba, Abia State',
    hobbies: 'Watching movies, football',
    photo: imgVector13,
    bio: [
      'Mr. Nwaneri is a business owner based in the city of Aba. He enjoys playing football and watching movies whenever his schedule allows.',
      'Running multiple branches nationwide, he relies on courier services to save time and operational cost. However, he frequently deals with delayed deliveries, lost goods, and inconsistent rider and customer-care experiences.',
    ],
    personality: [
      { left: 'Introvert', right: 'Extrovert', value: 65 },
      { left: 'Analytical', right: 'Creative', value: 35 },
      { left: 'Busy', right: 'Time rich', value: 15 },
      { left: 'Messy', right: 'Organized', value: 82 },
      { left: 'Independent', right: 'Team player', value: 40 },
    ],
    goals: ['Save time on dispatch', 'Save operational cost', 'Reliable, efficient delivery'],
    painPoints: [
      'Delayed deliveries',
      'Loss of goods in transit',
      'Unprofessional rider & support attitude',
      'Lack of real-time item tracking',
    ],
  },
  {
    name: 'Julliet Mida',
    age: 24,
    occupation: 'Videographer & Writer',
    location: 'Lagos',
    hobbies: 'Reading, writing, public speaking',
    photo: imgVector19,
    photoFlip: true,
    bio: [
      'Mida is a remote videographer and writer who enjoys reading, writing, and speaking at seminars and community programmes.',
      'Because her work keeps her indoors most of the day, she depends on door-to-door courier services for meals, gear, and everyday errands. Her main frustrations are limited payment methods, late arrivals, and inconsistent pricing.',
    ],
    personality: [
      { left: 'Introvert', right: 'Extrovert', value: 80 },
      { left: 'Analytical', right: 'Creative', value: 60 },
      { left: 'Busy', right: 'Time rich', value: 70 },
      { left: 'Messy', right: 'Organized', value: 42 },
      { left: 'Independent', right: 'Team player', value: 75 },
    ],
    goals: [
      'Door-to-door convenience',
      'Faster, more efficient errands',
      'Save time and energy',
      'Reduce personal transport costs',
    ],
    painPoints: [
      'Delayed deliveries',
      'Inconsistent pricing & quotes',
      'Limited payment methods',
      'Unclear rider location & ETA',
    ],
  },
];

export default function LogoAndPersonasSection() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string; title: string } | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useGsapScope(sectionRef, () => {
    gsap.utils.toArray<HTMLElement>('[data-gsap="identity-block"]').forEach((block) => {
      gsap.from(block, {
        opacity: 0,
        y: 22,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: block,
          start: 'top 85%',
          once: true,
        },
      });
    });

    gsap.from('[data-gsap="persona-card"]', {
      opacity: 0,
      y: 24,
      duration: 0.55,
      stagger: 0.14,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '[data-gsap="persona-grid"]',
        start: 'top 82%',
        once: true,
      },
    });

    gsap.from('[data-gsap="spectrum-dot"]', {
      left: '0%',
      opacity: 0,
      duration: 0.7,
      stagger: 0.05,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '[data-gsap="persona-grid"]',
        start: 'top 78%',
        once: true,
      },
    });
  });

  return (
    <section ref={sectionRef} id="identity" className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-[#1f2430]/10 flex flex-col gap-20">
      {/* Logo Design */}
      <div data-gsap="identity-block" className="flex flex-col gap-10" data-node-id="1:17922">
        <SectionHeader
          chapter="03 / Brand Identity"
          title="Logo Design"
        />

        <div className="flex flex-col gap-4 case-prose" data-node-id="1:17925">
          <p>
            <strong className="font-semibold text-[#1f2430]">REDI</strong> is derived from the word <span className="font-medium text-[#1f2430]">READY</span>, representing preparedness, speed, and reliability within reach.
          </p>
          <p>
            The brand concept draws from the phrase <span className="font-medium text-[#1f2430]">&ldquo;On your marks, Get Ready, Go&rdquo;</span>, positioning REDI as the trusted bridge carrying every parcel from origin to destination.
          </p>
          <p>
            Inspired by iconic logistics marks like FedEx, the wordmark pairs the letter <strong className="font-semibold text-[#1f2430]">R</strong> with a forward arrow (<code className="font-mono-meta text-sm bg-[#1f2430]/5 px-1.5 py-0.5 rounded">R + &gt;</code>) to convey forward motion and punctual delivery.
          </p>
        </div>

        {/* Concept Progression */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10">
          <div className="flex flex-col gap-1">
            <span className="font-mono-meta text-xs text-[#717784]">01 &middot; ON YOUR MARKS</span>
            <span className="font-display font-semibold text-lg text-[#1f2430]">Your Package</span>
          </div>
          <div className="flex flex-col gap-1 sm:border-x sm:border-[#1f2430]/10 sm:px-6">
            <span className="font-mono-meta text-xs text-[#0a46a8]">02 &middot; GET READY</span>
            <span className="font-display font-semibold text-lg text-[#0a46a8]">Get Redi</span>
          </div>
          <div className="flex flex-col gap-1 sm:pl-2">
            <span className="font-mono-meta text-xs text-[#717784]">03 &middot; GO</span>
            <span className="font-display font-semibold text-lg text-[#1f2430]">Destination</span>
          </div>
        </div>

        {/* Construction Grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 flex items-center justify-center">
            <img alt="REDI logo geometric construction grid" className="w-full max-w-[440px] h-auto object-contain" src={imgFrame} />
          </div>
          <div className="p-6 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 flex items-center justify-center">
            <img alt="REDI mark proportions and forward arrow geometry" className="w-full max-w-[440px] h-auto object-contain" src={imgFrame1} />
          </div>
        </div>

        {/* Logo Variations & Van Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-mono-meta text-xs tracking-[0.01em] text-[#717784]">Brand lockups</span>
              <div className="py-4 flex items-center justify-center">
                <div className="relative h-20 w-56">
                  <span className="absolute inset-[0_0_0_32.58%]">
                    <img alt="REDI primary logo" className="block size-full object-contain" src={imgGroup8} />
                  </span>
                  <span className="absolute inset-[0.21%_70.84%_6.47%_0]">
                    <img alt="" className="block size-full object-contain" src={imgGroup9} />
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-white border border-[#1f2430]/10 flex items-center justify-center h-20">
                <div className="relative h-9 w-24">
                  <span className="absolute inset-[0_0_0_32.58%]">
                    <img alt="Monochrome lockup" className="block size-full object-contain" src={imgGroup10} />
                  </span>
                  <span className="absolute inset-[0.21%_70.84%_6.47%_0]">
                    <img alt="" className="block size-full object-contain" src={imgGroup11} />
                  </span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-[#0a46a8] flex items-center justify-center h-20">
                <div className="relative h-9 w-24 flex items-center gap-1.5">
                  <img alt="White on blue mark" className="h-7 w-auto object-contain" src={imgGroup13} />
                  <img alt="White on blue wordmark" className="h-7 w-auto object-contain" src={imgGroup12} />
                </div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-[#1f2430]/10 flex items-center justify-center h-20">
                <img alt="Standalone REDI mark" className="h-10 w-auto object-contain" src={imgGroup14} />
              </div>
              <div className="p-4 rounded-xl bg-[#141414] flex items-center justify-center h-20">
                <img alt="Dark surface mark" className="h-10 w-auto object-contain" src={imgGroup13} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 flex flex-col justify-between gap-4">
            <span className="font-mono-meta text-xs tracking-[0.01em] text-[#717784]">Fleet branding application</span>
            <img
              alt="REDI branded delivery van mockup"
              className="w-full h-auto object-contain rounded-xl"
              src={imgGroup32}
            />
          </div>
        </div>
      </div>

      {/* User Personas */}
      <div className="flex flex-col gap-10" data-node-id="1:18176">
        <SectionHeader
          chapter="04 / User Personas"
          title="User Personas"
          subtitle="Two primary personas synthesized from user interviews and surveys representing commercial shippers and everyday remote professionals."
        />

        <div data-gsap="persona-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PERSONAS.map((persona) => (
            <article
              key={persona.name}
              data-gsap="persona-card"
              className="p-6 sm:p-8 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 flex flex-col gap-6"
            >
              <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center pb-5 border-b border-[#1f2430]/10">
                <img
                  alt={persona.name}
                  className={`size-24 rounded-2xl object-cover border border-[#1f2430]/10 shrink-0 ${
                    persona.photoFlip ? '-scale-y-100 rotate-180' : ''
                  }`}
                  src={persona.photo}
                />
                <div className="flex flex-col gap-1">
                  <h3 className="font-display font-bold text-xl text-[#0a46a8]">{persona.name}</h3>
                  <p className="text-sm font-medium text-[#1f2430]">
                    {persona.occupation} &middot; Age {persona.age}
                  </p>
                  <p className="text-xs text-[#717784] font-mono-meta">
                    {persona.location} &middot; {persona.hobbies}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 text-sm sm:text-base text-[#4a505c] leading-relaxed">
                {persona.bio.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Personality Spectrum */}
              <div className="flex flex-col gap-3 p-4 rounded-xl bg-[#fff7db]/70 border border-[#1f2430]/8">
                <span className="font-mono-meta text-xs font-medium tracking-[0.01em] text-[#0a46a8]">
                  Personality spectrum
                </span>
                <div className="flex flex-col gap-2.5">
                  {persona.personality.map((trait) => (
                    <div key={trait.left} className="flex flex-col gap-1">
                      <div className="flex justify-between text-xs font-medium text-[#4a505c]">
                        <span>{trait.left}</span>
                        <span>{trait.right}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#1f2430]/10 relative">
                        <div
                          data-gsap="spectrum-dot"
                          className="absolute top-1/2 -translate-y-1/2 size-3 rounded-full bg-[#0a46a8] border-2 border-white shadow-sm"
                          style={{ left: `calc(${trait.value}% - 6px)` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Goals & Pain Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="flex flex-col gap-2">
                  <h4 className="font-display font-bold text-base text-[#1f2430] pb-2 border-b border-[#1f2430]/10">
                    Goals
                  </h4>
                  <ul className="flex flex-col gap-1.5 text-sm text-[#4a505c]">
                    {persona.goals.map((goal) => (
                      <li key={goal} className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 rounded-full bg-emerald-600 shrink-0" aria-hidden="true" />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-2">
                  <h4 className="font-display font-bold text-base text-[#1f2430] pb-2 border-b border-[#1f2430]/10">
                    Pain Points
                  </h4>
                  <ul className="flex flex-col gap-1.5 text-sm text-[#4a505c]">
                    {persona.painPoints.map((pain) => (
                      <li key={pain} className="flex items-start gap-2">
                        <span className="mt-2 size-1.5 rounded-full bg-rose-600 shrink-0" aria-hidden="true" />
                        <span>{pain}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Empathy Map */}
      <div className="flex flex-col gap-6" data-node-id="1:18291">
        <SectionHeader
          chapter="05 / Synthesis"
          title="Empathy Map"
          subtitle="Mapping what users say, think, do, and feel when booking parcel deliveries."
        />
        <button
          type="button"
          onClick={() =>
            setLightbox({
              src: imgGroup411,
              alt: 'Empathy Map diagram showing user thoughts, feelings, actions, and pain points',
              title: 'Empathy Map',
            })
          }
          className="group relative w-full p-4 sm:p-6 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 hover:border-[#0a46a8]/40 transition-colors text-left cursor-zoom-in"
          data-node-id="1:18293"
        >
          <img alt="Empathy Map" className="w-full h-auto object-contain rounded-xl" src={imgGroup411} />
          <span className="mt-3 inline-flex items-center gap-1.5 font-mono-meta text-xs text-[#717784] group-hover:text-[#0a46a8] transition-colors">
            Click to inspect full resolution
          </span>
        </button>
      </div>

      {/* Problem Solving & User Flow */}
      <div className="flex flex-col gap-8" data-node-id="1:18294">
        <SectionHeader
          chapter="06 / Architecture"
          title="Problem Solving & User Flow"
          subtitle="Understanding user pain points and gains informed the core feature set and streamlined booking-to-delivery journey."
        />
        <button
          type="button"
          onClick={() =>
            setLightbox({
              src: imgAi1,
              alt: 'End-to-end User Flow diagram for Redi Logistics',
              title: 'User Flow Diagram',
            })
          }
          className="group relative w-full p-4 sm:p-6 rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 hover:border-[#0a46a8]/40 transition-colors text-left cursor-zoom-in"
          data-node-id="1:18300"
        >
          <img alt="User Flow diagram" className="w-full h-auto object-contain rounded-xl" src={imgAi1} />
          <span className="mt-3 inline-flex items-center gap-1.5 font-mono-meta text-xs text-[#717784] group-hover:text-[#0a46a8] transition-colors">
            Click to inspect full resolution
          </span>
        </button>
      </div>

      {/* Style Guide (Frame 251 1) */}
      <div className="flex flex-col gap-6">
        <SectionHeader
          chapter="07 / Design System"
          title="Style Guide"
          subtitle="Typography, color palette, iconography, and component tokens used across Light and Dark modes."
        />
        <div className="w-full rounded-2xl bg-[#fffdf5] border border-[#1f2430]/10 p-3 sm:p-6 overflow-hidden">
          <ResponsiveCanvasFrame nativeWidth={1680} nativeHeight={1950} align="center">
          <div className="h-[1950px] overflow-clip relative w-[1680px]" data-node-id="1:18301" data-name="Frame 251 1">
            <div className="absolute contents inset-[0_0_41.03%_0]" data-node-id="1:18302" data-name="Clip path group">
              <div className="absolute contents inset-[0_0_41.03%_0]" data-node-id="1:18305" data-name="Group">
                <div className="absolute inset-[0_0_41.03%_0] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[1680px_1150px]" data-node-id="1:18306" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector21} />
                </div>
                <div className="absolute inset-[0_0_70.93%_74.65%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1254.167px_0.05px] mask-size-[1680px_1150px]" data-node-id="1:18307" style={{ maskImage: `url("${imgVector20}")` }} data-name="Group">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup15} />
                </div>
                <div className="absolute inset-[6.25%_71.09%_90.58%_10.02%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-168.286px_-121.95px] mask-size-[1680px_1150px]" data-node-id="1:18312" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector22} />
                </div>
                <div className="absolute inset-[11.91%_83.27%_87.22%_9.98%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-167.625px_-232.24px] mask-size-[1680px_1150px]" data-node-id="1:18313" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
                </div>
                <div className="absolute inset-[12.88%_83.26%_87.07%_9.9%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-166.25px_-251.126px] mask-size-[1680px_1150px]" data-node-id="1:18314" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector24} />
                </div>
                <div className="absolute inset-[14.8%_82.46%_84.31%_11.35%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-190.701px_-288.631px] mask-size-[1680px_1150px]" data-node-id="1:18315" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector25} />
                </div>
                <div className="absolute inset-[16.5%_70.94%_78.43%_11.27%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-189.265px_-321.833px] mask-size-[1680px_1150px]" data-node-id="1:18316" style={{ maskImage: `url("${imgVector20}")` }} data-name="Group">
                  <div className="absolute inset-[-0.94%_-0.78%_-3.76%_-0.78%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup16} />
                  </div>
                </div>
                <div className="absolute inset-[23.16%_86.52%_76.3%_11.3%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-189.801px_-451.551px] mask-size-[1680px_1150px]" data-node-id="1:18319" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector26} />
                </div>
                <div className="absolute inset-[24.23%_86.5%_73.8%_11.27%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-189.265px_-472.415px] mask-size-[1680px_1150px]" data-node-id="1:18320" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector27} />
                </div>
                <div className="absolute inset-[24.23%_84.28%_73.8%_13.5%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-226.72px_-472.415px] mask-size-[1680px_1150px]" data-node-id="1:18321" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector28} />
                </div>
                <div className="absolute inset-[24.23%_82.05%_73.8%_15.72%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-264.175px_-472.415px] mask-size-[1680px_1150px]" data-node-id="1:18322" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector29} />
                </div>
                <div className="absolute inset-[24.23%_79.82%_73.8%_17.95%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-301.629px_-472.415px] mask-size-[1680px_1150px]" data-node-id="1:18323" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector30} />
                </div>
                <div className="absolute inset-[24.23%_77.59%_73.8%_20.18%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-339.084px_-472.415px] mask-size-[1680px_1150px]" data-node-id="1:18324" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector31} />
                </div>
                <div className="absolute inset-[24.23%_75.36%_73.8%_22.41%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-376.538px_-472.415px] mask-size-[1680px_1150px]" data-node-id="1:18325" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector32} />
                </div>
                <div className="absolute inset-[24.23%_73.13%_73.8%_24.64%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-413.993px_-472.415px] mask-size-[1680px_1150px]" data-node-id="1:18326" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector33} />
                </div>
                <div className="absolute inset-[24.23%_70.9%_73.8%_26.87%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-451.448px_-472.415px] mask-size-[1680px_1150px]" data-node-id="1:18327" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector34} />
                </div>
                <div className="absolute inset-[27.81%_87.38%_71.67%_11.29%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-189.596px_-542.225px] mask-size-[1680px_1150px]" data-node-id="1:18328" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector35} />
                </div>
                <div className="absolute inset-[28.9%_86.51%_69.12%_11.27%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-189.265px_-563.61px] mask-size-[1680px_1150px]" data-node-id="1:18329" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector36} />
                </div>
                <div className="absolute inset-[28.9%_84.28%_69.12%_13.49%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-226.701px_-563.61px] mask-size-[1680px_1150px]" data-node-id="1:18330" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector37} />
                </div>
                <div className="absolute inset-[28.9%_82.05%_69.12%_15.72%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-264.135px_-563.61px] mask-size-[1680px_1150px]" data-node-id="1:18331" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector38} />
                </div>
                <div className="absolute inset-[28.9%_79.82%_69.12%_17.95%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-301.571px_-563.61px] mask-size-[1680px_1150px]" data-node-id="1:18332" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector39} />
                </div>
                <div className="absolute inset-[28.9%_77.59%_69.12%_20.18%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-339.005px_-563.61px] mask-size-[1680px_1150px]" data-node-id="1:18333" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector40} />
                </div>
                <div className="absolute inset-[28.9%_75.36%_69.12%_22.41%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-376.44px_-563.61px] mask-size-[1680px_1150px]" data-node-id="1:18334" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector41} />
                </div>
                <div className="absolute inset-[28.9%_73.14%_69.12%_24.64%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-413.874px_-563.61px] mask-size-[1680px_1150px]" data-node-id="1:18335" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector42} />
                </div>
                <div className="absolute inset-[28.9%_70.91%_69.12%_26.86%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-451.309px_-563.61px] mask-size-[1680px_1150px]" data-node-id="1:18336" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector43} />
                </div>
                <div className="absolute inset-[14.8%_60.86%_84.31%_31.61%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-531.109px_-288.631px] mask-size-[1680px_1150px]" data-node-id="1:18337" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector44} />
                </div>
                <div className="absolute inset-[16.53%_51.27%_78.4%_31.57%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-530.42px_-322.297px] mask-size-[1680px_1150px]" data-node-id="1:18338" style={{ maskImage: `url("${imgVector20}")` }} data-name="Group">
                  <div className="absolute inset-[-8.05%_-5.52%_-24.14%_-5.52%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup17} />
                  </div>
                </div>
                <div className="absolute inset-[23.16%_66.22%_76.3%_31.6%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-530.956px_-451.551px] mask-size-[1680px_1150px]" data-node-id="1:18341" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector45} />
                </div>
                <div className="absolute inset-[24.3%_66.28%_73.8%_31.57%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-530.42px_-473.808px] mask-size-[1680px_1150px]" data-node-id="1:18342" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector46} />
                </div>
                <div className="absolute inset-[24.3%_64.13%_73.8%_33.72%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-566.558px_-473.808px] mask-size-[1680px_1150px]" data-node-id="1:18343" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector47} />
                </div>
                <div className="absolute inset-[24.3%_61.97%_73.8%_35.87%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-602.695px_-473.808px] mask-size-[1680px_1150px]" data-node-id="1:18344" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector48} />
                </div>
                <div className="absolute inset-[24.3%_59.82%_73.8%_38.03%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-638.833px_-473.808px] mask-size-[1680px_1150px]" data-node-id="1:18345" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector49} />
                </div>
                <div className="absolute inset-[24.3%_57.67%_73.8%_40.18%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-674.97px_-473.808px] mask-size-[1680px_1150px]" data-node-id="1:18346" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector50} />
                </div>
                <div className="absolute inset-[24.3%_55.52%_73.8%_42.33%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-711.108px_-473.808px] mask-size-[1680px_1150px]" data-node-id="1:18347" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector51} />
                </div>
                <div className="absolute inset-[24.3%_53.37%_73.8%_44.48%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-747.244px_-473.808px] mask-size-[1680px_1150px]" data-node-id="1:18348" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector52} />
                </div>
                <div className="absolute inset-[24.3%_51.22%_73.8%_46.63%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-783.382px_-473.808px] mask-size-[1680px_1150px]" data-node-id="1:18349" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector53} />
                </div>
                <div className="absolute inset-[27.78%_67.07%_71.69%_31.59%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-530.751px_-541.799px] mask-size-[1680px_1150px]" data-node-id="1:18350" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector54} />
                </div>
                <div className="absolute inset-[28.86%_66.27%_69.23%_31.57%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-530.42px_-562.72px] mask-size-[1680px_1150px]" data-node-id="1:18351" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector55} />
                </div>
                <div className="absolute inset-[28.86%_64.11%_69.23%_33.73%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-566.727px_-562.72px] mask-size-[1680px_1150px]" data-node-id="1:18352" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector56} />
                </div>
                <div className="absolute inset-[28.86%_61.94%_69.23%_35.89%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-603.033px_-562.72px] mask-size-[1680px_1150px]" data-node-id="1:18353" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector57} />
                </div>
                <div className="absolute inset-[28.86%_59.78%_69.23%_38.06%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-639.34px_-562.72px] mask-size-[1680px_1150px]" data-node-id="1:18354" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector58} />
                </div>
                <div className="absolute inset-[28.86%_57.62%_69.23%_40.22%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-675.647px_-562.72px] mask-size-[1680px_1150px]" data-node-id="1:18355" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector59} />
                </div>
                <div className="absolute inset-[28.86%_55.46%_69.23%_42.38%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-711.953px_-562.72px] mask-size-[1680px_1150px]" data-node-id="1:18356" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector60} />
                </div>
                <div className="absolute inset-[28.86%_53.3%_69.23%_44.54%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-748.26px_-562.72px] mask-size-[1680px_1150px]" data-node-id="1:18357" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector61} />
                </div>
                <div className="absolute inset-[28.86%_51.14%_69.23%_46.7%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-784.567px_-562.72px] mask-size-[1680px_1150px]" data-node-id="1:18358" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector62} />
                </div>
                <div className="absolute inset-[34.26%_83.84%_64.93%_10.21%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-171.559px_-668.158px] mask-size-[1680px_1150px]" data-node-id="1:18359" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector63} />
                </div>
                <div className="absolute inset-[35.16%_83.82%_64.79%_10.17%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-170.884px_-685.643px] mask-size-[1680px_1150px]" data-node-id="1:18360" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector64} />
                </div>
                <div className="absolute inset-[36.73%_81.26%_58.19%_11.19%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-188.029px_-716.271px] mask-size-[1680px_1150px]" data-node-id="1:18361" style={{ maskImage: `url("${imgVector20}")` }} data-name="Group">
                  <div className="absolute inset-[-8.24%_-12.88%_-24.73%_-12.88%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup18} />
                  </div>
                </div>
                <div className="absolute inset-[42.81%_82.43%_56.63%_12.34%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-207.267px_-834.786px] mask-size-[1680px_1150px]" data-node-id="1:18364" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector65} />
                </div>
                <div className="absolute inset-[36.73%_71.25%_58.19%_21.75%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-365.36px_-716.271px] mask-size-[1680px_1150px]" data-node-id="1:18365" style={{ maskImage: `url("${imgVector20}")` }} data-name="Group">
                  <div className="absolute inset-[-8.24%_-13.88%_-24.73%_-13.88%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup19} />
                  </div>
                </div>
                <div className="absolute inset-[42.81%_72.17%_56.49%_22.67%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-380.847px_-834.786px] mask-size-[1680px_1150px]" data-node-id="1:18368" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector66} />
                </div>
                <div className="absolute inset-[36.73%_61.3%_58.19%_31.76%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-533.515px_-716.271px] mask-size-[1680px_1150px]" data-node-id="1:18369" style={{ maskImage: `url("${imgVector20}")` }} data-name="Group">
                  <div className="absolute inset-[-8.24%_-14.01%_-24.73%_-14.01%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup20} />
                  </div>
                </div>
                <div className="absolute inset-[42.8%_63%_56.63%_33.48%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-562.422px_-834.64px] mask-size-[1680px_1150px]" data-node-id="1:18372" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector67} />
                </div>
                <div className="absolute inset-[36.73%_51.35%_58.19%_41.7%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-700.606px_-716.271px] mask-size-[1680px_1150px]" data-node-id="1:18373" style={{ maskImage: `url("${imgVector20}")` }} data-name="Group">
                  <div className="absolute inset-[-8.24%_-13.99%_-24.73%_-13.99%]">
                    <img alt="" className="block max-w-none size-full" src={imgGroup21} />
                  </div>
                </div>
                <div className="absolute inset-[42.81%_52.89%_56.63%_43.25%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-726.592px_-834.786px] mask-size-[1680px_1150px]" data-node-id="1:18376" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector68} />
                </div>
                <div className="absolute inset-[46%_84.78%_53.22%_9.92%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-166.638px_-897.048px] mask-size-[1680px_1150px]" data-node-id="1:18377" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector69} />
                </div>
                <div className="absolute inset-[46.87%_84.77%_53.08%_9.9%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-166.25px_-913.944px] mask-size-[1680px_1150px]" data-node-id="1:18378" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector70} />
                </div>
                <div className="absolute inset-[47.99%_82.67%_46.96%_9.9%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-166.25px_-935.879px] mask-size-[1680px_1150px]" data-node-id="1:18379" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector71} />
                </div>
                <div className="absolute inset-[50.22%_84.65%_49.18%_11.9%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-199.986px_-979.335px] mask-size-[1680px_1150px]" data-node-id="1:18380" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector72} />
                </div>
                <div className="absolute inset-[47.99%_72.68%_46.96%_19.88%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-334.012px_-935.879px] mask-size-[1680px_1150px]" data-node-id="1:18381" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector73} />
                </div>
                <div className="absolute inset-[50.23%_74.84%_49.18%_22.06%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-370.582px_-979.476px] mask-size-[1680px_1150px]" data-node-id="1:18382" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector74} />
                </div>
                <div className="absolute inset-[46%_64.46%_53.01%_30.15%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-506.546px_-897.048px] mask-size-[1680px_1150px]" data-node-id="1:18383" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector75} />
                </div>
                <div className="absolute inset-[46.87%_64.45%_53.08%_30.1%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-505.647px_-913.944px] mask-size-[1680px_1150px]" data-node-id="1:18384" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector76} />
                </div>
                <div className="absolute inset-[47.99%_62.46%_46.96%_30.1%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-505.647px_-935.879px] mask-size-[1680px_1150px]" data-node-id="1:18385" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector77} />
                </div>
                <div className="absolute inset-[50.22%_64.47%_49.18%_32.24%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-541.591px_-979.335px] mask-size-[1680px_1150px]" data-node-id="1:18386" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector78} />
                </div>
                <div className="absolute inset-[47.99%_52.5%_46.96%_40.06%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-673.005px_-935.879px] mask-size-[1680px_1150px]" data-node-id="1:18387" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector79} />
                </div>
                <div className="absolute inset-[50.23%_54.4%_49.18%_42.16%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-708.347px_-979.5px] mask-size-[1680px_1150px]" data-node-id="1:18388" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector80} />
                </div>
                <div className="absolute inset-[9.11%_36%_89.79%_57.2%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-960.989px_-177.691px] mask-size-[1680px_1150px]" data-node-id="1:18389" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector81} />
                </div>
                <div className="absolute inset-[10.08%_36%_89.86%_57.18%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-960.556px_-196.577px] mask-size-[1680px_1150px]" data-node-id="1:18390" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector82} />
                </div>
                <div className="absolute inset-[12.81%_32.34%_81.77%_57.72%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-969.659px_-249.792px] mask-size-[1680px_1150px]" data-node-id="1:18391" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector83} />
                </div>
                <div className="absolute inset-[13.53%_21.18%_84.94%_74.21%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1246.681px_-263.804px] mask-size-[1680px_1150px]" data-node-id="1:18392" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector84} />
                </div>
                <div className="absolute inset-[16.24%_20.58%_82.61%_74.2%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1246.476px_-316.764px] mask-size-[1680px_1150px]" data-node-id="1:18393" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector85} />
                </div>
                <div className="absolute inset-[19.15%_35.84%_78.21%_57.18%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-960.556px_-373.447px] mask-size-[1680px_1150px]" data-node-id="1:18394" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector86} />
                </div>
                <div className="absolute inset-[19.47%_40.21%_78.53%_57.54%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-966.612px_-379.678px] mask-size-[1680px_1150px]" data-node-id="1:18395" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector87} />
                </div>
                <div className="absolute inset-[20.12%_40.74%_79.19%_57.99%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-974.244px_-392.401px] mask-size-[1680px_1150px]" data-node-id="1:18396" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector88} />
                </div>
                <div className="absolute inset-[19.83%_37.84%_79.74%_60.19%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1011.189px_-386.722px] mask-size-[1680px_1150px]" data-node-id="1:18397" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector89} />
                </div>
                <div className="absolute inset-[20.69%_38.76%_78.95%_60.24%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1012.025px_-403.465px] mask-size-[1680px_1150px]" data-node-id="1:18398" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector90} />
                </div>
                <div className="absolute inset-[19.15%_27.18%_78.21%_65.84%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1106.039px_-373.447px] mask-size-[1680px_1150px]" data-node-id="1:18399" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector86} />
                </div>
                <div className="absolute inset-[19.47%_31.55%_78.53%_66.2%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1112.096px_-379.678px] mask-size-[1680px_1150px]" data-node-id="1:18400" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector91} />
                </div>
                <div className="absolute inset-[20.12%_32.09%_79.19%_66.65%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1119.776px_-392.401px] mask-size-[1680px_1150px]" data-node-id="1:18401" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector92} />
                </div>
                <div className="absolute inset-[19.83%_29.18%_79.74%_68.85%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1156.73px_-386.722px] mask-size-[1680px_1150px]" data-node-id="1:18402" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector93} />
                </div>
                <div className="absolute inset-[20.69%_28.92%_78.95%_68.88%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1157.12px_-403.465px] mask-size-[1680px_1150px]" data-node-id="1:18403" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector94} />
                </div>
                <div className="absolute inset-[19.15%_18.52%_78.21%_74.5%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1251.532px_-373.447px] mask-size-[1680px_1150px]" data-node-id="1:18404" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector95} />
                </div>
                <div className="absolute inset-[19.47%_22.89%_78.53%_74.86%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1257.589px_-379.678px] mask-size-[1680px_1150px]" data-node-id="1:18405" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector96} />
                </div>
                <div className="absolute inset-[20.12%_23.44%_79.19%_75.32%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1265.308px_-392.401px] mask-size-[1680px_1150px]" data-node-id="1:18406" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector97} />
                </div>
                <div className="absolute inset-[19.83%_20.53%_79.74%_77.52%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1302.263px_-386.722px] mask-size-[1680px_1150px]" data-node-id="1:18407" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector98} />
                </div>
                <div className="absolute inset-[20.69%_20.55%_78.95%_77.56%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1303.001px_-403.465px] mask-size-[1680px_1150px]" data-node-id="1:18408" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector99} />
                </div>
                <div className="absolute inset-[19.15%_9.86%_78.21%_83.16%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1397.015px_-373.447px] mask-size-[1680px_1150px]" data-node-id="1:18409" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector95} />
                </div>
                <div className="absolute inset-[19.47%_14.23%_78.53%_83.52%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1403.072px_-379.678px] mask-size-[1680px_1150px]" data-node-id="1:18410" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector96} />
                </div>
                <div className="absolute inset-[20.12%_14.8%_79.19%_83.98%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1410.899px_-392.401px] mask-size-[1680px_1150px]" data-node-id="1:18411" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector100} />
                </div>
                <div className="absolute inset-[19.83%_11.88%_79.74%_86.18%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1447.853px_-386.722px] mask-size-[1680px_1150px]" data-node-id="1:18412" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector101} />
                </div>
                <div className="absolute inset-[20.69%_12%_78.85%_86.22%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1448.485px_-403.465px] mask-size-[1680px_1150px]" data-node-id="1:18413" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector102} />
                </div>
                <div className="absolute inset-[24.48%_34.29%_74.44%_57.26%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-961.93px_-477.423px] mask-size-[1680px_1150px]" data-node-id="1:18414" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector103} />
                </div>
                <div className="absolute inset-[25.44%_34.28%_74.51%_57.18%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-960.556px_-496.016px] mask-size-[1680px_1150px]" data-node-id="1:18415" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector104} />
                </div>
                <div className="absolute inset-[28.04%_10.64%_49.91%_57.18%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-960.556px_-546.84px] mask-size-[1680px_1150px]" data-node-id="1:18416" style={{ maskImage: `url("${imgVector20}")` }} data-name="Vector">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" height="430" src={imgVector105} width="540.719" />
                </div>
              </div>
            </div>
            <div className="absolute inset-[58.97%_0_0_0]" data-node-id="1:18417" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector106} />
            </div>
            <div className="absolute inset-[65.29%_85.19%_33.61%_6.8%]" data-node-id="1:18418" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector107} />
            </div>
            <div className="absolute inset-[66.26%_85.12%_33.68%_6.77%]" data-node-id="1:18419" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector108} />
            </div>
            <div className="absolute inset-[67.64%_74.94%_24.36%_6.77%]" data-node-id="1:18420" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" height="156.081" src={imgVector109} width="307.222" />
            </div>
            <div className="absolute inset-[77.95%_89.44%_21.22%_6.85%]" data-node-id="1:18421" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector110} />
            </div>
            <div className="absolute inset-[78.88%_89.37%_21.07%_6.77%]" data-node-id="1:18422" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector111} />
            </div>
            <div className="absolute inset-[82.17%_88.33%_16.66%_6.87%]" data-node-id="1:18423" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector112} />
            </div>
            <div className="absolute inset-[87.59%_86.62%_11.23%_6.82%]" data-node-id="1:18424" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector113} />
            </div>
            <div className="absolute inset-[93.02%_87.91%_6.04%_6.87%]" data-node-id="1:18425" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector114} />
            </div>
            <div className="absolute inset-[80.28%_59.64%_4.08%_17.39%]" data-node-id="1:18426" data-name="Vector">
              <div className="absolute inset-[-0.16%_-0.13%]">
                <img alt="" className="block max-w-none size-full" src={imgVector115} />
              </div>
            </div>
            <div className="absolute inset-[81.28%_60.76%_15.95%_18.52%]" data-node-id="1:18427" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector116} />
            </div>
            <div className="absolute inset-[82.2%_69.15%_16.91%_26.89%]" data-node-id="1:18428" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector117} />
            </div>
            <div className="absolute inset-[86.74%_60.79%_10.54%_18.55%]" data-node-id="1:18429" data-name="Vector">
              <div className="absolute inset-[-0.94%_-0.14%]">
                <img alt="" className="block max-w-none size-full" src={imgVector118} />
              </div>
            </div>
            <div className="absolute inset-[87.64%_69.15%_11.48%_26.89%]" data-node-id="1:18430" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector119} />
            </div>
            <div className="absolute inset-[92.18%_60.79%_5.11%_18.55%]" data-node-id="1:18431" data-name="Vector">
              <div className="absolute inset-[-0.94%_-0.14%]">
                <img alt="" className="block max-w-none size-full" src={imgVector120} />
              </div>
            </div>
            <div className="absolute inset-[93.07%_69.15%_6.04%_26.89%]" data-node-id="1:18432" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector119} />
            </div>
            <div className="absolute inset-[65.29%_53.11%_33.84%_39.55%]" data-node-id="1:18433" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector121} />
            </div>
            <div className="absolute inset-[66.26%_53.05%_33.68%_39.47%]" data-node-id="1:18434" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector122} />
            </div>
            <div className="absolute inset-[67.68%_46.63%_24.4%_39.51%]" data-node-id="1:18435" data-name="Vector">
              <div className="absolute inset-[-0.49%_-0.32%]">
                <img alt="" className="block max-w-none size-full" src={imgVector123} />
              </div>
            </div>
            <div className="absolute inset-[68.91%_57.1%_29.32%_40.9%]" data-node-id="1:18436" data-name="Vector">
              <div className="absolute inset-[-2.17%_-2.24%]">
                <img alt="" className="block max-w-none size-full" src={imgVector124} />
              </div>
            </div>
            <div className="absolute inset-[68.91%_52.68%_29.32%_45.33%]" data-node-id="1:18437" data-name="Vector">
              <div className="absolute inset-[-2.17%_-2.24%]">
                <img alt="" className="block max-w-none size-full" src={imgVector125} />
              </div>
            </div>
            <div className="absolute inset-[68.91%_48.25%_29.32%_49.75%]" data-node-id="1:18438" data-name="Vector">
              <div className="absolute inset-[-2.17%_-2.24%]">
                <img alt="" className="block max-w-none size-full" src={imgVector126} />
              </div>
            </div>
            <div className="absolute inset-[72.6%_57.1%_25.63%_40.9%]" data-node-id="1:18439" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector127} />
            </div>
            <div className="absolute inset-[72.6%_57.1%_25.63%_40.9%]" data-node-id="1:18440" data-name="Vector">
              <div className="absolute inset-[-2.17%_-2.24%]">
                <img alt="" className="block max-w-none size-full" src={imgVector124} />
              </div>
            </div>
            <div className="absolute inset-[72.79%_57.32%_25.82%_41.12%]" data-node-id="1:18441" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector128} />
            </div>
            <div className="absolute inset-[72.6%_52.68%_25.63%_45.33%]" data-node-id="1:18442" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector127} />
            </div>
            <div className="absolute inset-[72.6%_52.68%_25.63%_45.33%]" data-node-id="1:18443" data-name="Vector">
              <div className="absolute inset-[-2.17%_-2.24%]">
                <img alt="" className="block max-w-none size-full" src={imgVector125} />
              </div>
            </div>
            <div className="absolute inset-[72.79%_52.89%_25.82%_45.54%]" data-node-id="1:18444" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector129} />
            </div>
            <div className="absolute inset-[72.6%_48.25%_25.63%_49.75%]" data-node-id="1:18445" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector127} />
            </div>
            <div className="absolute inset-[72.6%_48.25%_25.63%_49.75%]" data-node-id="1:18446" data-name="Vector">
              <div className="absolute inset-[-2.17%_-2.24%]">
                <img alt="" className="block max-w-none size-full" src={imgVector126} />
              </div>
            </div>
            <div className="absolute inset-[72.79%_48.47%_25.82%_49.97%]" data-node-id="1:18447" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector130} />
            </div>
            <div className="absolute inset-[63.28%_26.39%_35.62%_67.92%]" data-node-id="1:18448" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector131} />
            </div>
            <div className="absolute inset-[64.26%_26.32%_35.68%_67.82%]" data-node-id="1:18449" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector132} />
            </div>
            <div className="absolute inset-[65.83%_29.33%_33.48%_67.91%]" data-node-id="1:18450" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector133} />
            </div>
            <div className="absolute inset-[67.28%_7.98%_29.49%_67.86%]" data-node-id="1:18451" data-name="Vector">
              <div className="absolute inset-[-0.93%_-0.14%]">
                <img alt="" className="block max-w-none size-full" src={imgVector134} />
              </div>
            </div>
            <div className="absolute inset-[68.48%_21.6%_30.79%_69.24%]" data-node-id="1:18452" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector135} />
            </div>
            <div className="absolute inset-[71.98%_25.34%_27.14%_67.87%]" data-node-id="1:18453" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector136} />
            </div>
            <div className="absolute inset-[72.96%_25.27%_26.99%_67.82%]" data-node-id="1:18454" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector137} />
            </div>
            <div className="absolute inset-[74.36%_7.98%_22.43%_67.86%]" data-node-id="1:18455" data-name="Vector">
              <div className="absolute inset-[-0.93%_-0.14%]">
                <img alt="" className="block max-w-none size-full" src={imgVector138} />
              </div>
            </div>
            <div className="absolute inset-[75.55%_22.44%_23.53%_69.2%]" data-node-id="1:18456" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector139} />
            </div>
            <div className="absolute inset-[75.28%_9.9%_23.59%_88.81%]" data-node-id="1:18457" data-name="Vector">
              <div className="absolute inset-[-3.95%_-4.02%]">
                <img alt="" className="block max-w-none size-full" src={imgVector140} />
              </div>
            </div>
            <div className="absolute inset-[76.35%_9.83%_23.53%_90.03%]" data-node-id="1:18458" data-name="Vector">
              <div className="absolute inset-[-37.48%_-38.22%]">
                <img alt="" className="block max-w-none size-full" src={imgVector141} />
              </div>
            </div>
            <div className="absolute inset-[83.6%_42.08%_15.58%_54.9%]" data-node-id="1:18459" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector142} />
            </div>
            <div className="absolute inset-[84.52%_42.03%_15.43%_54.8%]" data-node-id="1:18460" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector143} />
            </div>
            <div className="absolute inset-[86.2%_6.92%_13.69%_92.93%]" data-node-id="1:18461" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector144} />
            </div>
            <div className="absolute inset-[86.06%_6.98%_13.55%_92.49%]" data-node-id="1:18462" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector145} />
            </div>
            <div className="absolute inset-[85.97%_7.14%_13.96%_92.5%]" data-node-id="1:18463" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector146} />
            </div>
            <div className="absolute inset-[86.12%_41.98%_13.88%_57.43%]" data-node-id="1:18464" data-name="Vector">
              <div className="absolute inset-[-0.38px_-3.86%]">
                <img alt="" className="block max-w-none size-full" src={imgVector147} />
              </div>
            </div>
            <div className="absolute inset-[86.33%_42.4%_13.67%_57.54%]" data-node-id="1:18465" data-name="Vector">
              <div className="absolute inset-[-0.38px_-38.59%]">
                <img alt="" className="block max-w-none size-full" src={imgVector148} />
              </div>
            </div>
            <div className="absolute inset-[86.33%_42.21%_13.67%_57.68%]" data-node-id="1:18466" data-name="Vector">
              <div className="absolute inset-[-0.38px_-19.28%]">
                <img alt="" className="block max-w-none size-full" src={imgVector149} />
              </div>
            </div>
            <div className="absolute inset-[85.99%_41.98%_13.57%_57.43%]" data-node-id="1:18467" data-name="Vector">
              <div className="absolute inset-[-4.42%_-3.86%]">
                <img alt="" className="block max-w-none size-full" src={imgVector150} />
              </div>
            </div>
            <div className="absolute inset-[88.12%_39.48%_11.74%_59.93%]" data-node-id="1:18468" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector151} />
            </div>
            <div className="absolute inset-[88.3%_39.48%_11.43%_59.93%]" data-node-id="1:18469" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector152} />
            </div>
            <div className="absolute inset-[85.99%_9.43%_13.97%_89.99%]" data-node-id="1:18470" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector153} />
            </div>
            <div className="absolute inset-[86.12%_9.43%_13.84%_89.99%]" data-node-id="1:18471" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector153} />
            </div>
            <div className="absolute inset-[86.25%_9.43%_13.71%_89.99%]" data-node-id="1:18472" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector154} />
            </div>
            <div className="absolute inset-[86.38%_9.43%_13.58%_89.99%]" data-node-id="1:18473" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector153} />
            </div>
            <div className="absolute inset-[85.98%_12.25%_13.56%_87.48%]" data-node-id="1:18474" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector155} />
            </div>
            <div className="absolute inset-[85.98%_11.93%_13.56%_87.8%]" data-node-id="1:18475" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector156} />
            </div>
            <div className="absolute inset-[85.98%_14.43%_13.56%_85.3%]" data-node-id="1:18476" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector157} />
            </div>
            <div className="absolute inset-[85.98%_14.75%_13.56%_84.98%]" data-node-id="1:18477" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector158} />
            </div>
            <div className="absolute inset-[88.18%_11.93%_11.48%_87.68%]" data-node-id="1:18478" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector159} />
            </div>
            <div className="absolute inset-[88.18%_12.13%_11.48%_87.48%]" data-node-id="1:18479" data-name="Vector">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector160} />
            </div>
            <div className="absolute inset-[88.09%_36.98%_11.39%_62.44%]" data-node-id="1:18480" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.85%]">
                <img alt="" className="block max-w-none size-full" src={imgVector161} />
              </div>
            </div>
            <div className="absolute inset-[88.31%_37.17%_11.59%_62.63%]" data-node-id="1:18481" data-name="Vector">
              <div className="absolute inset-[-21.33%_-10.94%]">
                <img alt="" className="block max-w-none size-full" src={imgVector162} />
              </div>
            </div>
            <div className="absolute inset-[85.95%_36.98%_13.53%_62.44%]" data-node-id="1:18482" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.85%]">
                <img alt="" className="block max-w-none size-full" src={imgVector163} />
              </div>
            </div>
            <div className="absolute inset-[86.15%_37.17%_13.75%_62.63%]" data-node-id="1:18483" data-name="Vector">
              <div className="absolute inset-[-21.33%_-10.94%]">
                <img alt="" className="block max-w-none size-full" src={imgVector164} />
              </div>
            </div>
            <div className="absolute inset-[88.09%_34.47%_11.39%_64.94%]" data-node-id="1:18484" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.86%]">
                <img alt="" className="block max-w-none size-full" src={imgVector165} />
              </div>
            </div>
            <div className="absolute inset-[88.26%_34.73%_11.56%_65.17%]" data-node-id="1:18485" data-name="Vector">
              <div className="absolute inset-[-10.64%_-21.94%]">
                <img alt="" className="block max-w-none size-full" src={imgVector166} />
              </div>
            </div>
            <div className="absolute inset-[85.95%_29.46%_13.53%_69.95%]" data-node-id="1:18486" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.86%]">
                <img alt="" className="block max-w-none size-full" src={imgVector167} />
              </div>
            </div>
            <div className="absolute inset-[86.12%_29.69%_13.7%_70.21%]" data-node-id="1:18487" data-name="Vector">
              <div className="absolute inset-[-10.61%_-21.95%]">
                <img alt="" className="block max-w-none size-full" src={imgVector168} />
              </div>
            </div>
            <div className="absolute inset-[85.95%_17.11%_13.82%_82.65%]" data-node-id="1:18488" data-name="Vector">
              <div className="absolute inset-[-8.34%_-9.65%]">
                <img alt="" className="block max-w-none size-full" src={imgVector169} />
              </div>
            </div>
            <div className="absolute inset-[86.18%_17.11%_13.7%_82.68%]" data-node-id="1:18489" data-name="Vector">
              <div className="absolute inset-[-16.68%_-11.1%]">
                <img alt="" className="block max-w-none size-full" src={imgVector170} />
              </div>
            </div>
            <div className="absolute inset-[86.15%_17.01%_13.61%_82.61%]" data-node-id="1:18490" data-name="Vector">
              <div className="absolute inset-[-8.01%_-5.99%]">
                <img alt="" className="block max-w-none size-full" src={imgVector171} />
              </div>
            </div>
            <div className="absolute inset-[86.15%_17.44%_13.73%_82.54%]" data-node-id="1:18491" data-name="Vector">
              <div className="absolute inset-[-15.98%_-130.95%_-15.98%_-130.92%]">
                <img alt="" className="block max-w-none size-full" src={imgVector172} />
              </div>
            </div>
            <div className="absolute inset-[85.97%_16.99%_13.61%_82.53%]" data-node-id="1:18492" data-name="Vector">
              <div className="absolute inset-[-4.65%_-4.78%]">
                <img alt="" className="block max-w-none size-full" src={imgVector173} />
              </div>
            </div>
            <div className="absolute inset-[85.97%_17.26%_13.95%_82.74%]" data-node-id="1:18493" data-name="Vector">
              <div className="absolute inset-[-24.96%_-0.38px]">
                <img alt="" className="block max-w-none size-full" src={imgVector174} />
              </div>
            </div>
            <div className="absolute inset-[86.39%_17.23%_13.53%_82.77%]" data-node-id="1:18494" data-name="Vector">
              <div className="absolute inset-[-24.96%_-0.38px]">
                <img alt="" className="block max-w-none size-full" src={imgVector174} />
              </div>
            </div>
            <div className="absolute inset-[85.95%_19.62%_13.7%_80.15%]" data-node-id="1:18495" data-name="Vector">
              <div className="absolute inset-[-5.56%_-9.63%]">
                <img alt="" className="block max-w-none size-full" src={imgVector175} />
              </div>
            </div>
            <div className="absolute inset-[86.15%_19.51%_13.61%_80.04%]" data-node-id="1:18496" data-name="Vector">
              <div className="absolute inset-[-8.01%_-5.04%]">
                <img alt="" className="block max-w-none size-full" src={imgVector176} />
              </div>
            </div>
            <div className="absolute inset-[86.06%_19.7%_13.94%_80.22%]" data-node-id="1:18497" data-name="Vector">
              <div className="absolute inset-[-318.25%_-27.67%_-318.34%_-27.67%]">
                <img alt="" className="block max-w-none size-full" src={imgVector177} />
              </div>
            </div>
            <div className="absolute inset-[86.12%_19.71%_13.88%_80.24%]" data-node-id="1:18498" data-name="Vector">
              <div className="absolute inset-[-727.43%_-47.92%_-727.61%_-47.92%]">
                <img alt="" className="block max-w-none size-full" src={imgVector178} />
              </div>
            </div>
            <div className="absolute inset-[86.39%_19.74%_13.53%_80.26%]" data-node-id="1:18499" data-name="Vector">
              <div className="absolute inset-[-24.96%_-0.38px]">
                <img alt="" className="block max-w-none size-full" src={imgVector174} />
              </div>
            </div>
            <div className="absolute inset-[88.23%_27.15%_11.6%_72.5%]" data-node-id="1:18500" data-name="Vector">
              <div className="absolute inset-[-12.2%_-6.43%]">
                <img alt="" className="block max-w-none size-full" src={imgVector179} />
              </div>
            </div>
            <div className="absolute inset-[88.39%_27.1%_11.39%_72.45%]" data-node-id="1:18501" data-name="Vector">
              <div className="absolute inset-[-9.07%_-5.14%]">
                <img alt="" className="block max-w-none size-full" src={imgVector180} />
              </div>
            </div>
            <div className="absolute inset-[88.34%_27.5%_11.66%_72.48%]" data-node-id="1:18502" data-name="Vector">
              <div className="absolute inset-[-0.38px_-100.72%]">
                <img alt="" className="block max-w-none size-full" src={imgVector181} />
              </div>
            </div>
            <div className="absolute inset-[88.34%_27.13%_11.66%_72.85%]" data-node-id="1:18503" data-name="Vector">
              <div className="absolute inset-[-0.38px_-103.37%]">
                <img alt="" className="block max-w-none size-full" src={imgVector182} />
              </div>
            </div>
            <div className="absolute inset-[88.47%_27.39%_11.53%_72.54%]" data-node-id="1:18504" data-name="Vector">
              <div className="absolute inset-[-0.38px_-34.16%]">
                <img alt="" className="block max-w-none size-full" src={imgVector183} />
              </div>
            </div>
            <div className="absolute inset-[88.47%_27.19%_11.53%_72.74%]" data-node-id="1:18505" data-name="Vector">
              <div className="absolute inset-[-0.38px_-34.46%]">
                <img alt="" className="block max-w-none size-full" src={imgVector184} />
              </div>
            </div>
            <div className="absolute inset-[88.17%_27.05%_11.74%_72.88%]" data-node-id="1:18506" data-name="Vector">
              <div className="absolute inset-[-21.45%_-31.03%_-21.46%_-31.02%]">
                <img alt="" className="block max-w-none size-full" src={imgVector185} />
              </div>
            </div>
            <div className="absolute inset-[88.09%_26.96%_11.71%_72.89%]" data-node-id="1:18507" data-name="Vector">
              <div className="absolute inset-[-9.69%_-14.41%_-9.7%_-14.4%]">
                <img alt="" className="block max-w-none size-full" src={imgVector186} />
              </div>
            </div>
            <div className="absolute inset-[88.09%_31.99%_11.39%_67.47%]" data-node-id="1:18508" data-name="Vector">
              <div className="absolute inset-[-3.82%_-4.28%_-3.84%_-4.28%]">
                <img alt="" className="block max-w-none size-full" src={imgVector187} />
              </div>
            </div>
            <div className="absolute inset-[85.95%_39.69%_13.74%_59.93%]" data-node-id="1:18509" data-name="Vector">
              <div className="absolute inset-[-6.25%_-5.93%]">
                <img alt="" className="block max-w-none size-full" src={imgVector188} />
              </div>
            </div>
            <div className="absolute inset-[86.03%_39.48%_13.58%_59.93%]" data-node-id="1:18510" data-name="Vector">
              <div className="absolute inset-[-5.01%_-3.85%]">
                <img alt="" className="block max-w-none size-full" src={imgVector189} />
              </div>
            </div>
            <div className="absolute inset-[86.37%_39.83%_13.53%_60.05%]" data-node-id="1:18511" data-name="Vector">
              <div className="absolute inset-[-18.81%_-19.35%]">
                <img alt="" className="block max-w-none size-full" src={imgVector190} />
              </div>
            </div>
            <div className="absolute inset-[86.37%_39.6%_13.53%_60.28%]" data-node-id="1:18512" data-name="Vector">
              <div className="absolute inset-[-18.81%_-19.26%]">
                <img alt="" className="block max-w-none size-full" src={imgVector191} />
              </div>
            </div>
            <div className="absolute inset-[86.13%_39.48%_13.74%_60.4%]" data-node-id="1:18513" data-name="Vector">
              <div className="absolute inset-[-14.98%_-19.26%]">
                <img alt="" className="block max-w-none size-full" src={imgVector192} />
              </div>
            </div>
            <div className="absolute inset-[85.95%_21.98%_13.56%_77.46%]" data-node-id="1:18514" data-name="Vector">
              <div className="absolute inset-[-3.95%_-4.06%]">
                <img alt="" className="block max-w-none size-full" src={imgVector193} />
              </div>
            </div>
            <div className="absolute inset-[86.42%_21.95%_13.53%_77.99%]" data-node-id="1:18515" data-name="Vector">
              <div className="absolute inset-[-37.44%_-38.51%]">
                <img alt="" className="block max-w-none size-full" src={imgVector194} />
              </div>
            </div>
            <div className="absolute inset-[88.26%_24.64%_11.56%_75.15%]" data-node-id="1:18516" data-name="Vector">
              <div className="absolute inset-[-10.46%_-10.76%]">
                <img alt="" className="block max-w-none size-full" src={imgVector195} />
              </div>
            </div>
            <div className="absolute inset-[88.13%_24.46%_11.43%_74.97%]" data-node-id="1:18517" data-name="Vector">
              <div className="absolute inset-[-4.53%_-3.94%]">
                <img alt="" className="block max-w-none size-full" src={imgVector196} />
              </div>
            </div>
            <div className="absolute inset-[88.09%_21.95%_11.39%_77.46%]" data-node-id="1:18518" data-name="Group">
              <div className="absolute inset-[-13.74%_-29.58%_-43.73%_-29.58%]">
                <img alt="" className="block max-w-none size-full" src={imgGroup22} />
              </div>
            </div>
            <div className="absolute inset-[85.95%_44.49%_13.53%_54.92%]" data-node-id="1:18525" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.86%]">
                <img alt="" className="block max-w-none size-full" src={imgVector197} />
              </div>
            </div>
            <div className="absolute inset-[88.11%_42.28%_11.74%_57.72%]" data-node-id="1:18526" data-name="Vector">
              <div className="absolute inset-[-13.64%_-0.38px]">
                <img alt="" className="block max-w-none size-full" src={imgVector198} />
              </div>
            </div>
            <div className="absolute inset-[88.44%_42.28%_11.42%_57.72%]" data-node-id="1:18527" data-name="Vector">
              <div className="absolute inset-[-13.64%_-0.38px]">
                <img alt="" className="block max-w-none size-full" src={imgVector198} />
              </div>
            </div>
            <div className="absolute inset-[88.11%_42.22%_11.89%_57.66%]" data-node-id="1:18528" data-name="Vector">
              <div className="absolute inset-[-0.38px_-19.29%]">
                <img alt="" className="block max-w-none size-full" src={imgVector199} />
              </div>
            </div>
            <div className="absolute inset-[88.58%_42.22%_11.42%_57.66%]" data-node-id="1:18529" data-name="Vector">
              <div className="absolute inset-[-0.38px_-19.29%]">
                <img alt="" className="block max-w-none size-full" src={imgVector199} />
              </div>
            </div>
            <div className="absolute inset-[88.23%_42.37%_11.7%_57.49%]" data-node-id="1:18530" data-name="Vector">
              <div className="absolute inset-[-27.28%_-16.21%]">
                <img alt="" className="block max-w-none size-full" src={imgVector200} />
              </div>
            </div>
            <div className="absolute inset-[88.4%_42.05%_11.53%_57.81%]" data-node-id="1:18531" data-name="Vector">
              <div className="absolute inset-[-27.28%_-16.19%]">
                <img alt="" className="block max-w-none size-full" src={imgVector201} />
              </div>
            </div>
            <div className="absolute inset-[88.19%_42.48%_11.72%_57.46%]" data-node-id="1:18532" data-name="Vector">
              <div className="absolute inset-[-21.7%_-38.59%]">
                <img alt="" className="block max-w-none size-full" src={imgVector202} />
              </div>
            </div>
            <div className="absolute inset-[88.42%_42.02%_11.49%_57.92%]" data-node-id="1:18533" data-name="Vector">
              <div className="absolute inset-[-21.7%_-38.52%]">
                <img alt="" className="block max-w-none size-full" src={imgVector203} />
              </div>
            </div>
            <div className="absolute inset-[88.26%_42.18%_11.56%_57.62%]" data-node-id="1:18534" data-name="Vector">
              <div className="absolute inset-[-10.7%_-11.02%]">
                <img alt="" className="block max-w-none size-full" src={imgVector204} />
              </div>
            </div>
            <div className="absolute inset-[88.23%_42.05%_11.7%_57.81%]" data-node-id="1:18535" data-name="Vector">
              <div className="absolute inset-[-27.28%_-16.19%]">
                <img alt="" className="block max-w-none size-full" src={imgVector205} />
              </div>
            </div>
            <div className="absolute inset-[88.4%_42.37%_11.53%_57.49%]" data-node-id="1:18536" data-name="Vector">
              <div className="absolute inset-[-27.28%_-16.21%]">
                <img alt="" className="block max-w-none size-full" src={imgVector206} />
              </div>
            </div>
            <div className="absolute inset-[88.19%_42.02%_11.72%_57.92%]" data-node-id="1:18537" data-name="Vector">
              <div className="absolute inset-[-21.7%_-38.52%]">
                <img alt="" className="block max-w-none size-full" src={imgVector207} />
              </div>
            </div>
            <div className="absolute inset-[88.42%_42.48%_11.49%_57.46%]" data-node-id="1:18538" data-name="Vector">
              <div className="absolute inset-[-21.7%_-38.59%]">
                <img alt="" className="block max-w-none size-full" src={imgVector208} />
              </div>
            </div>
            <div className="absolute inset-[88.13%_19.6%_11.44%_79.97%]" data-node-id="1:18539" data-name="Vector">
              <div className="absolute inset-[-4.57%_-5.27%]">
                <img alt="" className="block max-w-none size-full" src={imgVector209} />
              </div>
            </div>
            <div className="absolute inset-[88.32%_19.6%_11.43%_80.12%]" data-node-id="1:18540" data-name="Vector">
              <div className="absolute inset-[-7.92%_-8.15%]">
                <img alt="" className="block max-w-none size-full" src={imgVector210} />
              </div>
            </div>
            <div className="absolute inset-[88.21%_19.44%_11.51%_80.4%]" data-node-id="1:18541" data-name="Vector">
              <div className="absolute inset-[-6.94%_-14.66%_-6.95%_-14.66%]">
                <img alt="" className="block max-w-none size-full" src={imgVector211} />
              </div>
            </div>
            <div className="absolute inset-[88.09%_19.44%_11.38%_79.97%]" data-node-id="1:18542" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.86%]">
                <img alt="" className="block max-w-none size-full" src={imgVector212} />
              </div>
            </div>
            <div className="absolute inset-[88.13%_17.09%_11.43%_82.47%]" data-node-id="1:18543" data-name="Vector">
              <div className="absolute inset-[-4.46%_-5.23%]">
                <img alt="" className="block max-w-none size-full" src={imgVector213} />
              </div>
            </div>
            <div className="absolute inset-[88.2%_16.94%_11.51%_82.91%]" data-node-id="1:18544" data-name="Vector">
              <div className="absolute inset-[-6.75%_-14.66%]">
                <img alt="" className="block max-w-none size-full" src={imgVector214} />
              </div>
            </div>
            <div className="absolute inset-[88.25%_17.2%_11.68%_82.71%]" data-node-id="1:18545" data-name="Vector">
              <div className="absolute inset-[-24.96%_-25.67%]">
                <img alt="" className="block max-w-none size-full" src={imgVector215} />
              </div>
            </div>
            <div className="absolute inset-[88.09%_9.42%_11.39%_89.99%]" data-node-id="1:18546" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.86%]">
                <img alt="" className="block max-w-none size-full" src={imgVector216} />
              </div>
            </div>
            <div className="absolute inset-[88.28%_9.57%_11.72%_90.13%]" data-node-id="1:18547" data-name="Vector">
              <div className="absolute inset-[-0.38px_-7.7%]">
                <img alt="" className="block max-w-none size-full" src={imgVector217} />
              </div>
            </div>
            <div className="absolute inset-[88.41%_9.66%_11.59%_90.13%]" data-node-id="1:18548" data-name="Vector">
              <div className="absolute inset-[-0.38px_-11%]">
                <img alt="" className="block max-w-none size-full" src={imgVector218} />
              </div>
            </div>
            <div className="absolute inset-[85.95%_24.45%_13.53%_74.96%]" data-node-id="1:18549" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.85%]">
                <img alt="" className="block max-w-none size-full" src={imgVector219} />
              </div>
            </div>
            <div className="absolute inset-[85.97%_24.83%_13.56%_75.12%]" data-node-id="1:18550" data-name="Vector">
              <div className="absolute inset-[-4.17%_-52.9%]">
                <img alt="" className="block max-w-none size-full" src={imgVector220} />
              </div>
            </div>
            <div className="absolute inset-[85.97%_24.61%_13.79%_75.34%]" data-node-id="1:18551" data-name="Vector">
              <div className="absolute inset-[-8.34%_-52.38%_-8.34%_-52.39%]">
                <img alt="" className="block max-w-none size-full" src={imgVector221} />
              </div>
            </div>
            <div className="absolute inset-[86.29%_24.75%_13.68%_74.99%]" data-node-id="1:18552" data-name="Vector">
              <div className="absolute inset-[-51.61%_-8.56%]">
                <img alt="" className="block max-w-none size-full" src={imgVector222} />
              </div>
            </div>
            <div className="absolute inset-[86.09%_24.48%_13.87%_74.99%]" data-node-id="1:18553" data-name="Vector">
              <div className="absolute inset-[-51.43%_-4.28%_-51.45%_-4.28%]">
                <img alt="" className="block max-w-none size-full" src={imgVector223} />
              </div>
            </div>
            <div className="absolute inset-[86.29%_24.47%_13.55%_75.34%]" data-node-id="1:18554" data-name="Vector">
              <div className="absolute inset-[-11.71%_-12.05%]">
                <img alt="" className="block max-w-none size-full" src={imgVector224} />
              </div>
            </div>
            <div className="absolute inset-[86.44%_24.45%_13.53%_75.52%]" data-node-id="1:18555" data-name="Vector">
              <div className="absolute inset-[-74.88%_-77.02%]">
                <img alt="" className="block max-w-none size-full" src={imgVector225} />
              </div>
            </div>
            <div className="absolute inset-[86.21%_32.14%_13.79%_67.62%]" data-node-id="1:18556" data-name="Vector">
              <div className="absolute inset-[-0.38px_-9.63%]">
                <img alt="" className="block max-w-none size-full" src={imgVector226} />
              </div>
            </div>
            <div className="absolute inset-[86.1%_32.26%_13.69%_67.74%]" data-node-id="1:18557" data-name="Vector">
              <div className="absolute inset-[-9.36%_-0.38px]">
                <img alt="" className="block max-w-none size-full" src={imgVector227} />
              </div>
            </div>
            <div className="absolute inset-[85.95%_31.97%_13.53%_67.45%]" data-node-id="1:18558" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.86%]">
                <img alt="" className="block max-w-none size-full" src={imgVector228} />
              </div>
            </div>
            <div className="absolute inset-[88.35%_29.64%_11.65%_70.13%]" data-node-id="1:18559" data-name="Vector">
              <div className="absolute inset-[-0.38px_-9.65%]">
                <img alt="" className="block max-w-none size-full" src={imgVector229} />
              </div>
            </div>
            <div className="absolute inset-[88.09%_29.46%_11.39%_69.95%]" data-node-id="1:18560" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.86%]">
                <img alt="" className="block max-w-none size-full" src={imgVector230} />
              </div>
            </div>
            <div className="absolute inset-[88.09%_14.43%_11.39%_84.98%]" data-node-id="1:18561" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.85%]">
                <img alt="" className="block max-w-none size-full" src={imgVector161} />
              </div>
            </div>
            <div className="absolute inset-[88.28%_14.6%_11.58%_85.15%]" data-node-id="1:18562" data-name="Vector">
              <div className="absolute inset-[-13.21%_-9.07%]">
                <img alt="" className="block max-w-none size-full" src={imgVector231} />
              </div>
            </div>
            <div className="absolute inset-[86.15%_34.66%_13.73%_65.13%]" data-node-id="1:18563" data-name="Vector">
              <div className="absolute inset-[-15.52%_-10.65%]">
                <img alt="" className="block max-w-none size-full" src={imgVector232} />
              </div>
            </div>
            <div className="absolute inset-[85.95%_34.47%_13.53%_64.94%]" data-node-id="1:18564" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.85%]">
                <img alt="" className="block max-w-none size-full" src={imgVector233} />
              </div>
            </div>
            <div className="absolute inset-[86.57%_27.02%_13.43%_72.4%]" data-node-id="1:18565" data-name="Vector">
              <div className="absolute inset-[-0.38px_-3.85%]">
                <img alt="" className="block max-w-none size-full" src={imgVector234} />
              </div>
            </div>
            <div className="absolute inset-[86.07%_27.04%_13.43%_72.42%]" data-node-id="1:18566" data-name="Vector">
              <div className="absolute inset-[-3.85%_-4.27%_0_-4.27%]">
                <img alt="" className="block max-w-none size-full" src={imgVector235} />
              </div>
            </div>
            <div className="absolute inset-[86.29%_27.16%_13.43%_72.54%]" data-node-id="1:18567" data-name="Vector">
              <div className="absolute inset-[-6.82%_-7.72%]">
                <img alt="" className="block max-w-none size-full" src={imgVector236} />
              </div>
            </div>
            <div className="absolute inset-[86.42%_27.37%_13.54%_72.63%]" data-node-id="1:18568" data-name="Vector">
              <div className="absolute inset-[-49.6%_-0.38px]">
                <img alt="" className="block max-w-none size-full" src={imgVector237} />
              </div>
            </div>
            <div className="absolute inset-[86.2%_27.27%_13.8%_72.65%]" data-node-id="1:18569" data-name="Vector">
              <div className="absolute inset-[-0.38px_-25.67%]">
                <img alt="" className="block max-w-none size-full" src={imgVector238} />
              </div>
            </div>
            <div className="absolute inset-[87.89%_7.03%_11.94%_92.78%]" data-node-id="1:18570" data-name="Vector">
              <div className="absolute inset-[-11.47%_-11.76%_-11.48%_-11.76%]">
                <img alt="" className="block max-w-none size-full" src={imgVector239} />
              </div>
            </div>
            <div className="absolute inset-[88.13%_6.93%_11.7%_92.68%]" data-node-id="1:18571" data-name="Vector">
              <div className="absolute inset-[-11.41%_-5.73%]">
                <img alt="" className="block max-w-none size-full" src={imgVector240} />
              </div>
            </div>
            <div className="absolute inset-[87.77%_6.83%_11.7%_92.58%]" data-node-id="1:18572" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.86%]">
                <img alt="" className="block max-w-none size-full" src={imgVector241} />
              </div>
            </div>
            <div className="absolute inset-[89.97%_39.86%_10.03%_59.96%]" data-node-id="1:18573" data-name="Vector">
              <div className="absolute inset-[-0.38px_-12.84%]">
                <img alt="" className="block max-w-none size-full" src={imgVector242} />
              </div>
            </div>
            <div className="absolute inset-[89.76%_39.8%_10.03%_59.81%]" data-node-id="1:18574" data-name="Vector">
              <div className="absolute inset-[-9.03%_-5.93%]">
                <img alt="" className="block max-w-none size-full" src={imgVector243} />
              </div>
            </div>
            <div className="absolute inset-[89.84%_39.66%_9.77%_59.81%]" data-node-id="1:18575" data-name="Vector">
              <div className="absolute inset-[-5.01%_-4.28%]">
                <img alt="" className="block max-w-none size-full" src={imgVector244} />
              </div>
            </div>
            <div className="absolute inset-[89.98%_39.6%_9.91%_60.25%]" data-node-id="1:18576" data-name="Vector">
              <div className="absolute inset-[-18.27%_-15.02%]">
                <img alt="" className="block max-w-none size-full" src={imgVector245} />
              </div>
            </div>
            <div className="absolute inset-[89.75%_42.21%_9.76%_57.38%]" data-node-id="1:18577" data-name="Vector">
              <div className="absolute inset-[-4.01%_-4.57%_-4.01%_-5.45%]">
                <img alt="" className="block max-w-none size-full" src={imgVector246} />
              </div>
            </div>
            <div className="absolute inset-[89.78%_42.05%_9.87%_57.8%]" data-node-id="1:18578" data-name="Vector">
              <div className="absolute inset-[-5.51%_-15.43%]">
                <img alt="" className="block max-w-none size-full" src={imgVector247} />
              </div>
            </div>
            <div className="absolute inset-[89.67%_44.5%_9.84%_55.08%]" data-node-id="1:18579" data-name="Vector">
              <div className="absolute inset-[-4.01%_-5.45%_-4.01%_-4.57%]">
                <img alt="" className="block max-w-none size-full" src={imgVector248} />
              </div>
            </div>
            <div className="absolute inset-[89.78%_44.92%_9.87%_54.93%]" data-node-id="1:18580" data-name="Vector">
              <div className="absolute inset-[-5.51%_-15.43%]">
                <img alt="" className="block max-w-none size-full" src={imgVector249} />
              </div>
            </div>
            <div className="absolute inset-[88.14%_44.55%_11.34%_54.86%]" data-node-id="1:18581" data-name="Vector">
              <div className="absolute inset-[-3.75%_-3.86%]">
                <img alt="" className="block max-w-none size-full" src={imgVector250} />
              </div>
            </div>
            <div className="absolute inset-[88.28%_44.73%_11.52%_55.15%]" data-node-id="1:18582" data-name="Vector">
              <div className="absolute inset-[-9.79%_-18.91%_-9.79%_-18.9%]">
                <img alt="" className="block max-w-none size-full" src={imgVector251} />
              </div>
            </div>
            <div className="absolute inset-[89.76%_37.03%_9.8%_62.49%]" data-node-id="1:18583" data-name="Vector">
              <div className="absolute inset-[-4.45%_-4.8%_-4.45%_-4.81%]">
                <img alt="" className="block max-w-none size-full" src={imgVector252} />
              </div>
            </div>
            <div className="absolute inset-[89.73%_37.21%_10.24%_62.68%]" data-node-id="1:18584" data-name="Vector">
              <div className="absolute inset-[-59.67%_-20.78%]">
                <img alt="" className="block max-w-none size-full" src={imgVector253} />
              </div>
            </div>
            <div className="absolute inset-[90.18%_37.18%_9.74%_62.64%]" data-node-id="1:18585" data-name="Vector">
              <div className="absolute inset-[0_-12.88%_-24.96%_-12.88%]">
                <img alt="" className="block max-w-none size-full" src={imgVector254} />
              </div>
            </div>
          </div>
        </ResponsiveCanvasFrame>
        </div>
      </div>

      <ScreenLightbox
        isOpen={Boolean(lightbox)}
        onClose={() => setLightbox(null)}
        src={lightbox?.src || ''}
        alt={lightbox?.alt || ''}
        title={lightbox?.title}
      />
    </section>
  );
}
