import {
  img,
  imgAkarIconsFacebookFill,
  imgAkarIconsGoogleContainedFill,
  imgAntDesignAppleFilled,
  imgArrow6,
  imgArrowSquareRight,
  imgCarbonTwoPersonLift,
  imgCarbonTwoPersonLift1,
  imgCodiconPackage,
  imgEllipse2,
  imgEllipse3,
  imgEllipse32,
  imgEllipse33,
  imgEllipse34,
  imgEllipse35,
  imgEllipse36,
  imgEllipse37,
  imgEllipse38,
  imgEllipse39,
  imgEllipse40,
  imgEllipse41,
  imgEllipse42,
  imgEllipse43,
  imgEyeSlash,
  imgFrame100,
  imgFrame106,
  imgFrame127,
  imgFrame131,
  imgFrame50,
  imgFrame51,
  imgFrame52,
  imgFrame53,
  imgFrame54,
  imgFrame83,
  imgFrame84,
  imgFrame85,
  imgFrame86,
  imgFrame87,
  imgFrame88,
  imgFrame89,
  imgFrame90,
  imgFrame91,
  imgFrame92,
  imgFrame93,
  imgFrame94,
  imgFrame95,
  imgFrame96,
  imgFrame97,
  imgFrame98,
  imgFrame99,
  imgGoodTick,
  imgGroup,
  imgGroup1,
  imgGroup2,
  imgGroup3,
  imgGroup4,
  imgGroup5,
  imgGroup6,
  imgGroup7,
  imgHealthiconsCallCentre,
  imgIcRoundLogOut,
  imgIconsPin,
  imgIconsPin1,
  imgImage1,
  imgImage14,
  imgImage15,
  imgImage16,
  imgImage17,
  imgImage51,
  imgLine45,
  imgLine46,
  imgMaskGroup,
  imgMenu,
  imgMessageText,
  imgNotification,
  imgNotification1,
  imgProfileCircle,
  imgSearchNormal,
  imgVector2,
  imgVector3,
  imgVuesaxLinearArrowSquareRight,
  imgVuesaxLinearEyeSlash,
  imgVuesaxLinearHouse2,
  imgVuesaxLinearHouse3,
  imgVuesaxLinearHouse4,
  imgVuesaxLinearMap,
  imgVuesaxLinearNotification,
  imgVuesaxLinearProfileCircle,
  imgVuesaxLinearProfileCircle1,
  imgVuesaxLinearProfileCircle2,
  imgVuesaxLinearSearchNormal,
  imgVuesaxLinearSmartCar,
  imgVuesaxLinearSmartCar1,
  imgVuesaxLinearWallet2,
  imgVuesaxLinearWallet3,
  imgVuesaxLinearWallet4,
  imgX,
  imgYoutube,
} from '../assetsMap';

import { useRef } from 'react';
import ResponsiveCanvasFrame from '../components/ResponsiveCanvasFrame';
import { gsap, useGsapScope } from '../lib/gsap';

const RECRUITER_SNAPSHOT = [
  { label: 'Role', value: 'Brand Identity, UX Research, UI/UX' },
  { label: 'Timeline', value: '6 Weeks (Jul–Aug 2026)' },
  { label: 'Scope', value: '40+ Screens · Light & Dark Mode' },
  { label: 'Tools', value: 'Figma, Illustrator, Google Forms' },
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useGsapScope(heroRef, () => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('[data-gsap="hero-eyebrow"]', { opacity: 0, y: 12, duration: 0.45 })
      .from('[data-gsap="hero-title"], [data-gsap="hero-copy"]', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
      }, '-=0.25')
      .from('[data-gsap="hero-stat"]', {
        opacity: 0,
        y: 14,
        duration: 0.45,
        stagger: 0.06,
      }, '-=0.3')
      .from('[data-gsap="hero-cta"]', { opacity: 0, y: 10, duration: 0.4 }, '-=0.25')
      .from('[data-gsap="hero-phone"]', {
        opacity: 0,
        y: 24,
        scale: 0.96,
        duration: 0.65,
        ease: 'expo.out',
      }, '-=0.45');

    gsap.to('[data-gsap="hero-phone"]', {
      y: -28,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  });

  return (
    <section
      ref={heroRef}
      className="relative w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-16 lg:pt-16 lg:pb-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
        {/* Left Hero Column — 30-Second Recruiter Scan */}
        <div className="lg:col-span-7 relative flex flex-col gap-6 items-start w-full max-w-[640px] z-10">
          <p
            data-gsap="hero-eyebrow"
            className="font-mono-meta text-xs tracking-[0.01em] text-[#717784]"
          >
            UX Case Study · Nigeria Logistics · July – Aug 2026
          </p>

          <div className="flex flex-col gap-4 items-start w-full" data-node-id="1:17844">
            <h1
              data-gsap="hero-title"
              className="font-display font-semibold text-[40px] lg:text-[56px] leading-[1.06] tracking-[-0.03em] text-[#1f2430]"
              data-node-id="1:17847"
            >
              Redi Logistics Mobile App
            </h1>

            <p data-gsap="hero-copy" className="case-prose text-[#4a505c]">
              An end-to-end courier and parcel delivery app for individuals and businesses across Nigeria, solving opaque pricing, delayed dispatches, and missing live tracking.
            </p>
          </div>

          {/* Recruiter Snapshot Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full" data-node-id="1:17848">
            {RECRUITER_SNAPSHOT.map((item) => (
              <div
                key={item.label}
                data-gsap="hero-stat"
                className="px-4 py-3 rounded-xl bg-[#fffdf5] border border-[#1f2430]/10 flex flex-col gap-0.5"
              >
                <dt className="font-mono-meta text-xs tracking-[0.01em] text-[#717784]">
                  {item.label}
                </dt>
                <dd className="text-sm font-semibold text-[#1f2430]">{item.value}</dd>
              </div>
            ))}
          </dl>

          {/* Primary & Secondary CTAs */}
          <div data-gsap="hero-cta" className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#overview"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0a46a8] text-white text-sm font-semibold hover:bg-[#083786] transition-colors"
            >
              Read Case Study
              <svg
                aria-hidden="true"
                className="size-4"
                fill="none"
                viewBox="0 0 16 16"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 3.5v9M8 12.5l4-4M8 12.5l-4-4" />
              </svg>
            </a>

            <a
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1f2430] text-white text-sm font-semibold hover:bg-[#32394a] transition-colors"
              href="https://dt019107.github.io/deepak-portfolio-website/"
              data-node-id="1:20549"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>View Figma Design</span>
              <svg
                aria-hidden="true"
                className="size-4"
                fill="none"
                viewBox="0 0 16 16"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Hero — Rider Chat Mockup */}
        <div className="lg:col-span-5 flex flex-col items-center gap-3 w-full" data-node-id="1:17798">
          <div data-gsap="hero-phone" className="w-full max-w-[394px] mx-auto">
            <ResponsiveCanvasFrame nativeWidth={393.165} nativeHeight={665.332} align="center">
          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:17799">
            <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:17800" data-name="тень">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
            </div>
            <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:17801" data-name="image 5.1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
            </div>
            <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:17802" data-name="Mask Group">
              <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:17804">
                <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.003px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:17805" style={{ maskImage: `url("${imgX}")` }} data-name="X">
                  <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:17805;42:3970" data-name="Mask Group">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                    </div>
                  </div>
                  <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:17805;39:566" data-name="блик" />
                  <div className="absolute bg-white h-[655.709px] left-[-18.41px] top-[-40.36px] w-[303.07px]" data-node-id="I1:17805;996:4863" data-name="Chat">
                    <div className="absolute bg-[#9a48ec] h-[623.844px] left-0 overflow-clip top-[31.86px] w-[303.07px]" data-node-id="I1:17805;996:4865">
                      <div className="absolute bg-white h-[521.168px] left-0 overflow-clip rounded-tl-[16px] rounded-tr-[16px] top-[102.68px] w-[303.07px]" data-node-id="I1:17805;996:4866">
                        <div className="absolute content-stretch flex gap-[140.206px] items-center left-[11.33px] top-[28.32px]" data-node-id="I1:17805;996:4867">
                          <div className="bg-[#efefef] content-stretch flex items-start px-[22.659px] py-[3.541px] relative rounded-[16px] shrink-0" data-node-id="I1:17805;996:4868">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4869" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Message
                            </p>
                          </div>
                          <div className="content-stretch flex gap-[8.497px] items-center relative shrink-0" data-node-id="I1:17805;996:4870">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[14px] whitespace-nowrap" data-node-id="I1:17805;996:4871" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Active
                            </p>
                            <div className="relative shrink-0 size-[4.957px]" data-node-id="I1:17805;996:4872">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse34} />
                            </div>
                          </div>
                        </div>
                        <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[67.27px] w-[278.995px]" data-node-id="I1:17805;996:4873">
                          <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:17805;996:4874">
                            <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:17805;996:4875">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse35} width="38.946" />
                            </div>
                            <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:17805;996:4876">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                            </div>
                          </div>
                          <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:17805;996:4877">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4878">
                              <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:17805;996:4879" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Favour Nwaeze
                              </p>
                            </div>
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4880" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Hello Ken, Hope you are doing great
                            </p>
                          </div>
                          <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:17805;996:4881">
                            <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4882">
                              5min
                            </p>
                            <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:17805;996:4883">
                              <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:17805;996:4884">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                              </div>
                              <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[2.83px] not-italic text-[10px] text-white top-[1.42px] whitespace-nowrap" data-node-id="I1:17805;996:4885">
                                4
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[130.29px] w-[278.995px]" data-node-id="I1:17805;996:4886">
                          <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:17805;996:4887">
                            <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:17805;996:4888">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse38} width="38.946" />
                            </div>
                          </div>
                          <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:17805;996:4890">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4891">
                              <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:17805;996:4892" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Dami Young
                              </p>
                            </div>
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4893" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Oh my goodness
                            </p>
                          </div>
                          <div className="absolute bottom-[14.27px] content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px]" data-node-id="I1:17805;996:4894">
                            <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4895">
                              15min
                            </p>
                          </div>
                        </div>
                        <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[193.31px] w-[278.995px]" data-node-id="I1:17805;996:4899">
                          <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:17805;996:4900">
                            <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:17805;996:4901">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse39} width="38.946" />
                            </div>
                          </div>
                          <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:17805;996:4903">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4904">
                              <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:17805;996:4905" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Elv King
                              </p>
                            </div>
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4906" style={{ fontVariationSettings: '"wdth" 100' }}>
                              wow wow wow wow
                            </p>
                          </div>
                          <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:17805;996:4907">
                            <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4908">
                              1day
                            </p>
                          </div>
                        </div>
                        <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[256.34px] w-[278.995px]" data-node-id="I1:17805;996:4912">
                          <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:17805;996:4913">
                            <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:17805;996:4914">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse40} width="38.946" />
                            </div>
                            <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:17805;996:4915">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                            </div>
                          </div>
                          <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:17805;996:4916">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4917">
                              <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:17805;996:4918" style={{ fontVariationSettings: '"wdth" 100' }}>
                                James Grant
                              </p>
                            </div>
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4919" style={{ fontVariationSettings: '"wdth" 100' }}>
                              How was the party
                            </p>
                          </div>
                          <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:17805;996:4920">
                            <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4921">
                              1day
                            </p>
                            <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:17805;996:4922">
                              <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:17805;996:4923">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                              </div>
                              <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-1.37px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:17805;996:4924">
                                1
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[319.36px] w-[278.995px]" data-node-id="I1:17805;996:4925">
                          <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:17805;996:4926">
                            <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:17805;996:4927">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse41} width="38.946" />
                            </div>
                            <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:17805;996:4928">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                            </div>
                          </div>
                          <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:17805;996:4929">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4930">
                              <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:17805;996:4931" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Mrs Grace Love
                              </p>
                            </div>
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4932" style={{ fontVariationSettings: '"wdth" 100' }}>
                              You have just won 10 million dollars, baby
                            </p>
                          </div>
                          <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:17805;996:4933">
                            <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4934">
                              5days
                            </p>
                            <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:17805;996:4935">
                              <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:17805;996:4936">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                              </div>
                              <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-2.08px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:17805;996:4937">
                                2
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[382.38px] w-[278.995px]" data-node-id="I1:17805;996:4938">
                          <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:17805;996:4939">
                            <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:17805;996:4940">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse42} width="38.946" />
                            </div>
                          </div>
                          <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:17805;996:4942">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4943">
                              <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:17805;996:4944" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Math Lee
                              </p>
                            </div>
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4945" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Bros I dey H o
                            </p>
                          </div>
                          <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:17805;996:4946">
                            <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4947">
                              1week
                            </p>
                          </div>
                        </div>
                        <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[445.4px] w-[278.995px]" data-node-id="I1:17805;996:4951">
                          <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:17805;996:4952">
                            <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:17805;996:4953">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse43} width="38.946" />
                            </div>
                            <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:17805;996:4954">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                            </div>
                          </div>
                          <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:17805;996:4955">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4956">
                              <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:17805;996:4957" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Coutinho Flippe
                              </p>
                            </div>
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4958" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Huge one man, nice chating with you
                            </p>
                          </div>
                          <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:17805;996:4959">
                            <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4960">
                              3weeks
                            </p>
                          </div>
                        </div>
                        <div className="absolute bg-white h-[39.654px] left-0 overflow-clip shadow-[0px_-1.416px_2.832px_0px_#8a8a8a40] top-[485.76px] w-[303.07px]" data-node-id="I1:17805;996:4964" data-name="home">
                          <div className="absolute content-stretch flex gap-[82.141px] items-start left-[31.16px] top-[7.79px]" data-node-id="I1:17805;996:4965">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4966" data-name="vuesax/linear/message-text">
                              <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4967" data-name="vuesax/linear/profile-circle">
                                <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:17805;996:4968" data-name="profile-circle">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfileCircle} />
                                </div>
                              </div>
                            </div>
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4973" data-name="vuesax/linear/message-text">
                              <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:17805;996:4974" data-name="message-text">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMessageText} />
                              </div>
                            </div>
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4979" data-name="vuesax/linear/message-text">
                              <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4980" data-name="vuesax/linear/youtube">
                                <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:17805;996:4981" data-name="youtube">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgYoutube} />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="absolute bg-[#9a48ec] h-[2.124px] left-[129.58px] top-0 w-[41.778px]" data-node-id="I1:17805;996:4986" />
                        </div>
                      </div>
                      <div className="absolute bg-[#cfa4fa] content-stretch flex gap-[7.081px] items-start left-[11.33px] px-[10.622px] py-[5.665px] rounded-[16px] top-[65.15px] w-[280.411px]" data-node-id="I1:17805;996:4987">
                        <div className="absolute contents inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:17805;996:4988" data-name="vuesax/linear/search-normal">
                          <div className="absolute inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:17805;996:4989" data-name="search-normal">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearchNormal} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:17805;996:4993" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Search message
                        </p>
                      </div>
                      <div className="absolute content-stretch flex gap-[96.303px] items-center left-[11.33px] top-[4.25px]" data-node-id="I1:17805;996:4994">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:4995" data-name="vuesax/linear/menu">
                          <div className="relative shrink-0 size-[21.951px]" data-node-id="I1:17805;996:4996" data-name="menu">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:17805;996:5001">
                          <div className="relative shrink-0 size-[35.405px]" data-node-id="I1:17805;996:5002">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" height="35.405" src={imgEllipse32} width="35.405" />
                          </div>
                          <div className="absolute left-[34.7px] size-[7.789px] top-[29.74px]" data-node-id="I1:17805;996:5003">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse33} />
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:17805;996:5004" data-name="vuesax/linear/notification">
                          <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:17805;996:5005" data-name="notification">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotification} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bg-[#000d1d] h-[597.644px] left-[-4.96px] overflow-auto top-[-11.33px] w-[276.162px]" data-node-id="I1:17805;1095:4406" data-name="Home">
                    <div className="absolute content-stretch flex items-start left-[9.91px] p-[7.081px] top-[257.04px]" data-node-id="I1:17805;1095:4407">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:17805;1095:4408" style={{ fontVariationSettings: '"wdth" 100' }}>
                        What would you like to do
                      </p>
                    </div>
                    <div className="absolute content-stretch flex flex-col gap-[16.995px] h-[259.168px] items-end left-[16.99px] overflow-x-clip overflow-y-auto top-[283.95px]" data-node-id="I1:17805;1095:4409">
                      <div className="content-stretch flex gap-[16.286px] items-start relative shrink-0" data-node-id="I1:17805;1095:4410">
                        <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:17805;1095:4411" data-name="customer care">
                          <div className="absolute content-stretch flex items-start left-[4.96px] p-[4.249px] top-[11.33px]" data-node-id="I1:17805;1095:4412" data-name="healthicons:call-centre">
                            <div className="h-[25.492px] relative shrink-0 w-[25.491px]" data-node-id="I1:17805;1095:4413" data-name="Group">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup} />
                            </div>
                          </div>
                          <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:17805;1095:4416">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:17805;1095:4417" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Customer Care
                            </p>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:17805;1095:4418" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Our customer care service line is available from 8 -9pm week days and 9 - 5 weekends - tap to call us today
                          </p>
                        </div>
                        <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:17805;1095:4419">
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[11.33px] left-[8.5px] text-[#0a46a8] text-[12px] top-[47.44px] whitespace-nowrap" data-node-id="I1:17805;1095:4420" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Send a package
                          </p>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[63.02px] w-[89.93px]" data-node-id="I1:17805;1095:4421" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Request for a driver to pick up or deliver your package for you
                          </p>
                          <div className="absolute h-[23.868px] left-[8.5px] top-[19.12px] w-[28.441px]" data-node-id="I1:17805;1095:4422" data-name="codicon:package">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCodiconPackage} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:17805;1095:4424">
                        <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:17805;1095:4425" data-name="fund wallet">
                          <div className="absolute h-[26.2px] left-[8.5px] top-[16.29px] w-[24.178px]" data-node-id="I1:17805;1095:4426" data-name="healthicons:call-centre">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthiconsCallCentre} />
                          </div>
                          <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:17805;1095:4428">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:17805;1095:4429" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Fund your wallet
                            </p>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:17805;1095:4430" style={{ fontVariationSettings: '"wdth" 100' }}>
                            To fund your wallet is as easy as ABC, make use of our fast technology and top-up your wallet today
                          </p>
                        </div>
                        <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:17805;1095:4431" data-name="driver">
                          <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:17805;1095:4432">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:17805;1095:4433" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Book a rider
                            </p>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:17805;1095:4434" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Search for available rider within your area
                          </p>
                          <div className="absolute inset-[17.61%_62.8%_61.64%_7.55%]" data-node-id="I1:17805;1095:4435" data-name="Vector">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:17805;1095:4436">
                        <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:17805;1095:4437" data-name="fund wallet">
                          <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:17805;1095:4438">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:17805;1095:4439" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Enroll as a rider
                            </p>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:17805;1095:4440" style={{ fontVariationSettings: '"wdth" 100' }}>
                            A chance for you to earn as you become one of our delivery agents, enroll and get the necessary trainings from our crew to get started.
                          </p>
                          <div className="absolute inset-[13.21%_68.83%_59.75%_7.55%]" data-node-id="I1:17805;1095:4441" data-name="Vector">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
                          </div>
                        </div>
                        <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:17805;1095:4442" data-name="fund wallet">
                          <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:17805;1095:4443">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:17805;1095:4444" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Refer and earn
                            </p>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:17805;1095:4445" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Refer a friend to our platform and stand the chance of winning lots of goodies plus free delivery
                          </p>
                          <div className="absolute left-[8.5px] size-[29.741px] top-[16.29px]" data-node-id="I1:17805;1095:4446" data-name="carbon:two-person-lift">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[8.497px] items-start left-[16.99px] overflow-x-auto overflow-y-clip top-[198.27px] w-[242.173px]" data-node-id="I1:17805;1095:4450" data-name="ads">
                      <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:17805;1095:4451">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame50} />
                        </div>
                        <div className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[3.54px] text-[10px] text-white top-[12.04px] w-[49.568px]" data-node-id="I1:17805;1095:4452" style={{ fontVariationSettings: '"wdth" 100' }}>
                          <p className="leading-[11.33px] mb-0">Tech Meetup</p>
                          <p className="leading-[11.33px]">coming soon</p>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[4.974px] left-[82.14px] text-[10px] text-white top-[36.82px] whitespace-nowrap" data-node-id="I1:17805;1095:4453" style={{ fontVariationSettings: '"wdth" 100' }}>
                          www.techmeetup
                        </p>
                      </div>
                      <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:17805;1095:4454">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame51} />
                        </div>
                        <div className="absolute bg-[#ed3a3a] content-stretch flex items-start left-[29.74px] opacity-70 p-[2.124px] rounded-[12px] top-[7.08px]" data-node-id="I1:17805;1095:4455">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] text-center w-[49.568px]" data-node-id="I1:17805;1095:4456" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Love Revolution
                          </p>
                        </div>
                      </div>
                      <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:17805;1095:4457">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame52} />
                        </div>
                      </div>
                      <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:17805;1095:4458">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame53} />
                        </div>
                        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[17.41px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:17805;1095:4459" style={{ fontVariationSettings: '"wdth" 100' }}>
                          The
                        </p>
                        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[94.93px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:17805;1095:4460" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Genius
                        </p>
                      </div>
                      <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:17805;1095:4461">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame54} />
                        </div>
                        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[56.82px] text-[#ed3a3a] text-[10px] text-center top-[16.29px] whitespace-nowrap" data-node-id="I1:17805;1095:4462" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Cooked Up
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[164.989px] items-center left-[17.7px] top-[181.98px]" data-node-id="I1:17805;1095:4463">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:17805;1095:4464" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Special for you
                      </p>
                      <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:17805;1095:4465" data-name="vuesax/linear/arrow-square-right">
                        <div className="absolute contents inset-0" data-node-id="I1:17805;1095:4466" data-name="vuesax/linear/arrow-square-right">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearArrowSquareRight} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-[#000d1d] bottom-[-0.36px] h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] w-[276.162px]" data-node-id="I1:17805;1095:4471" data-name="Component 23">
                      <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:17805;1095:4471;101:4679">
                        <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:17805;1095:4471;101:4680">
                          <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:17805;1095:4471;101:4681" data-name="vuesax/linear/house-2">
                            <div className="absolute contents inset-0" data-node-id="I1:17805;1095:4471;101:4682" data-name="vuesax/linear/house-2">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse2} />
                            </div>
                          </div>
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:17805;1095:4471;101:4690" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Home
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:17805;1095:4471;101:4691">
                          <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:17805;1095:4471;101:4692" data-name="vuesax/linear/wallet-3">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet3} />
                          </div>
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;1095:4471;101:4699" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Wallet
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:17805;1095:4471;101:4700">
                          <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:17805;1095:4471;101:4701" data-name="vuesax/linear/smart-car">
                            <div className="absolute contents inset-0" data-node-id="I1:17805;1095:4471;101:4702" data-name="vuesax/linear/smart-car">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar} />
                            </div>
                          </div>
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;1095:4471;101:4715" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Track
                          </p>
                        </div>
                        <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:17805;1095:4471;101:4716">
                          <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:17805;1095:4471;101:4717" data-name="vuesax/linear/profile-circle">
                            <div className="absolute contents inset-0" data-node-id="I1:17805;1095:4471;101:4718" data-name="vuesax/linear/profile-circle">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle} />
                            </div>
                          </div>
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:17805;1095:4471;101:4724" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Profile
                          </p>
                        </div>
                      </div>
                      <div className="absolute bg-[#0a46a8] h-[1.416px] left-[10.62px] rounded-[16px] top-0 w-[24.784px]" data-node-id="I1:17805;1095:4471;101:4725" />
                    </div>
                    <div className="absolute bg-[#001b3b] h-[64.438px] left-[16.99px] overflow-clip rounded-[6px] top-[89.93px] w-[241.465px]" data-node-id="I1:17805;1095:4473">
                      <div className="absolute left-[-26.2px] size-[86.389px] top-[32.57px]" data-node-id="I1:17805;1095:4474">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[21.243px] left-[8.5px] text-[16px] text-white top-[17.7px] whitespace-nowrap" data-node-id="I1:17805;1095:4475" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Hello Ken
                      </p>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[8.5px] text-[10px] text-white top-[36.11px] whitespace-nowrap" data-node-id="I1:17805;1095:4476" style={{ fontVariationSettings: '"wdth" 100' }}>
                        We trust you are having a great time
                      </p>
                      <div className="absolute left-[182.69px] size-[86.389px] top-[-43.9px]" data-node-id="I1:17805;1095:4477">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                      </div>
                      <div className="absolute left-[212.43px] size-[16.995px] top-[24.08px]" data-node-id="I1:17805;1095:4478" data-name="vuesax/linear/notification">
                        <div className="absolute contents inset-0" data-node-id="I1:17805;1095:4479" data-name="vuesax/linear/notification">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearNotification} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-[#001b3b] content-stretch flex gap-[7.081px] items-start left-[16.99px] pl-[8.497px] pr-[172.779px] py-[6.373px] rounded-[6px] top-[48.86px]" data-node-id="I1:17805;1095:4485">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:17805;1095:4486" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search services
                      </p>
                      <div className="-translate-y-1/2 absolute left-[225.89px] size-[8.497px] top-[calc(50%-0.37px)]" data-node-id="I1:17805;1095:4487" data-name="vuesax/linear/search-normal">
                        <div className="absolute contents inset-0" data-node-id="I1:17805;1095:4488" data-name="vuesax/linear/search-normal">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:17805;1096:13207" data-name="Splash">
                    <div className="absolute bg-white border-[#0a46a8] border-[0.708px] border-solid h-[597.644px] left-0 overflow-clip top-0 w-[276.162px]" data-node-id="I1:17805;1096:13208" data-name="Splash">
                      <div className="absolute bg-white h-[69.081px] left-[-0.71px] top-[-0.71px] w-[166.406px]" data-node-id="I1:17805;1096:13208;138:4880" />
                      <div className="absolute h-[54.918px] left-[61.61px] overflow-clip top-[270.5px] w-[152.243px]" data-node-id="I1:17805;1096:13208;138:4883" data-name="Frame">
                        <div className="absolute contents inset-0" data-node-id="I1:17805;1096:13208;138:4884" data-name="Group">
                          <div className="absolute inset-[0_0_0_32.58%]" data-node-id="I1:17805;1096:13208;138:4885" data-name="Group">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                          </div>
                          <div className="absolute inset-[0.22%_70.84%_6.47%_0]" data-node-id="I1:17805;1096:13208;138:4899" data-name="Group">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup2} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
            </ResponsiveCanvasFrame>
          </div>

          <p className="font-mono-meta text-xs text-[#717784] text-center max-w-[360px]">
            Direct Rider Chat: real-time pickup coordination
          </p>
        </div>
      </div>
    </section>
  );
}
