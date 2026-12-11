import {
  img,
  imgAddSquare1,
  imgAkarIconsFacebookFill,
  imgAkarIconsGoogleContainedFill,
  imgAntDesignAppleFilled,
  imgArrowSquareRight8,
  imgArrowSquareRight9,
  imgBackgroundComplete,
  imgBackgroundComplete1,
  imgBackgroundSimple,
  imgBackgroundSimple1,
  imgBiCreditCard2BackFill1,
  imgCarbonTwoPersonLift,
  imgCarbonTwoPersonLift1,
  imgCharacter,
  imgCharacter1,
  imgCheckbox,
  imgClock2,
  imgClock3,
  imgCodiconPackage,
  imgDeleteButton1,
  imgDictation1,
  imgDocuments,
  imgDocuments1,
  imgEllipse2,
  imgEllipse3,
  imgEllipse31,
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
  imgEmoji2,
  imgEyeSlash5,
  imgEyeSlash6,
  imgFrame103,
  imgFrame104,
  imgFrame106,
  imgFrame130,
  imgFrame179,
  imgFrame50,
  imgFrame51,
  imgFrame52,
  imgFrame53,
  imgFrame54,
  imgFrame61,
  imgFrame62,
  imgFrame83,
  imgFrame84,
  imgFreepikBackgroundCompleteInject2,
  imgFreepikCharacter1Inject2,
  imgFreepikCharacter1Inject3,
  imgFreepikCharacter2Inject2,
  imgFreepikDeviceInject2,
  imgFreepikFloorInject2,
  imgFreepikSpeechBubbleInject2,
  imgGroup1,
  imgGroup29,
  imgGroup3,
  imgGroup30,
  imgGroup31,
  imgGroup47638,
  imgHealthiconsCallCentre,
  imgIcBaselineFeedback1,
  imgIcRoundLogOut,
  imgIconsPin,
  imgIconsPin4,
  imgImage1,
  imgImage51,
  imgMaskGroup,
  imgMenu,
  imgMessageText,
  imgNotification,
  imgNotification1,
  imgProfileCircle1,
  imgRectangle10,
  imgRectangle11,
  imgRectangle6,
  imgRectangle7,
  imgRectangle8,
  imgRectangle9,
  imgRocket,
  imgSearchNormal1,
  imgSearchNormal2,
  imgShadow,
  imgShadow1,
  imgSimpleLineIconsCalender1,
  imgSystemKeyboardsIPhoneLightAlphabetic1,
  imgTriangle1,
  imgVector2,
  imgVector260,
  imgVector261,
  imgVector262,
  imgVector263,
  imgVector264,
  imgVector265,
  imgVector266,
  imgVector267,
  imgVector268,
  imgVector269,
  imgVector270,
  imgVector271,
  imgVector272,
  imgVector273,
  imgVector274,
  imgVector275,
  imgVector276,
  imgVector277,
  imgVector278,
  imgVector279,
  imgVector280,
  imgVector281,
  imgVector282,
  imgVector283,
  imgVector284,
  imgVector285,
  imgVector286,
  imgVector287,
  imgVector288,
  imgVector289,
  imgVector290,
  imgVector291,
  imgVector292,
  imgVector293,
  imgVector294,
  imgVector295,
  imgVector296,
  imgVector297,
  imgVector298,
  imgVector299,
  imgVector3,
  imgVector300,
  imgVector301,
  imgVector302,
  imgVector303,
  imgVector304,
  imgVector305,
  imgVector306,
  imgVector307,
  imgVector308,
  imgVector309,
  imgVector310,
  imgVector311,
  imgVector312,
  imgVector313,
  imgVector314,
  imgVector315,
  imgVector316,
  imgVector317,
  imgVector318,
  imgVector319,
  imgVector320,
  imgVector321,
  imgVector322,
  imgVector323,
  imgVuesaxLinearHouse2,
  imgVuesaxLinearHouse4,
  imgVuesaxLinearHouse5,
  imgVuesaxLinearMap,
  imgVuesaxLinearNotification,
  imgVuesaxLinearProfileCircle3,
  imgVuesaxLinearProfileCircle4,
  imgVuesaxLinearSearchNormal,
  imgVuesaxLinearSmartCar2,
  imgVuesaxLinearSmartCar3,
  imgVuesaxLinearSun1,
  imgVuesaxLinearWallet6,
  imgVuesaxLinearWallet7,
  imgVuesaxLinearWallet8,
  imgX,
  imgYoutube,
} from '../assetsMap';

import { useRef } from 'react';
import SectionHeader from '../components/SectionHeader';
import { gsap, ScrollTrigger, useGsapScope } from '../lib/gsap';

export default function HifiScreensSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGsapScope(sectionRef, () => {
    const phones = gsap.utils.toArray<HTMLElement>(
      '[data-gsap="hifi-grid"] > div',
    );
    ScrollTrigger.batch(phones, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) => {
        gsap.from(batch, {
          opacity: 0,
          y: 26,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power3.out',
        });
      },
    });
  });

  return (
    <section ref={sectionRef} id="hifi" className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20 flex flex-col gap-16" data-node-id="1:20268">
      <SectionHeader
        chapter="10 / High-Fidelity UI"
        title="Hi-Fi Screens"
        subtitle="Final visual design in light mode across onboarding, authentication, core navigation, and parcel tracking."
      />

      {/* Splash & Onboarding Screens */}
      <div className="flex flex-col gap-8 items-start w-full">
        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#1f2430]/10" data-node-id="1:20270">
          <div className="flex items-center gap-3">
            <span className="font-mono-meta text-xs font-medium text-[#0a46a8] bg-[#0a46a8]/10 px-2 py-0.5 rounded">01</span>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1f2430]" data-node-id="1:20271">
              Splash &amp; Onboarding Screens
            </h3>
          </div>
          <span className="text-sm text-[#717784]">First-time user introduction &amp; value proposition</span>
        </div>
        <div data-gsap="hifi-grid" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-y-[24px] gap-x-[8px] place-items-center w-full max-w-[1600px]">
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20274">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20275" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20276" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20277" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20279">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20280" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20280;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20280;39:566" data-name="блик" />
              <div className="absolute bg-white h-[655.709px] left-[-18.41px] top-[-40.36px] w-[303.07px]" data-node-id="I1:20280;996:4863" data-name="Chat">
                <div className="absolute bg-[#9a48ec] h-[623.844px] left-0 overflow-clip top-[31.86px] w-[303.07px]" data-node-id="I1:20280;996:4865">
                  <div className="absolute bg-white h-[521.168px] left-0 overflow-clip rounded-tl-[16px] rounded-tr-[16px] top-[102.68px] w-[303.07px]" data-node-id="I1:20280;996:4866">
                    <div className="absolute content-stretch flex gap-[140.206px] items-center left-[11.33px] top-[28.32px]" data-node-id="I1:20280;996:4867">
                      <div className="bg-[#efefef] content-stretch flex items-start px-[22.659px] py-[3.541px] relative rounded-[16px] shrink-0" data-node-id="I1:20280;996:4868">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4869" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Message
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[8.497px] items-center relative shrink-0" data-node-id="I1:20280;996:4870">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[14px] whitespace-nowrap" data-node-id="I1:20280;996:4871" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Active
                        </p>
                        <div className="relative shrink-0 size-[4.957px]" data-node-id="I1:20280;996:4872">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse34} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[67.27px] w-[278.995px]" data-node-id="I1:20280;996:4873">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20280;996:4874">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20280;996:4875">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse35} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20280;996:4876">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20280;996:4877">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4878">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20280;996:4879" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Favour Nwaeze
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4880" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Hello Ken, Hope you are doing great
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20280;996:4881">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4882">
                          5min
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20280;996:4883">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20280;996:4884">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[2.83px] not-italic text-[10px] text-white top-[1.42px] whitespace-nowrap" data-node-id="I1:20280;996:4885">
                            4
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[130.29px] w-[278.995px]" data-node-id="I1:20280;996:4886">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20280;996:4887">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20280;996:4888">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse38} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20280;996:4890">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4891">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20280;996:4892" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Dami Young
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4893" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Oh my goodness
                        </p>
                      </div>
                      <div className="absolute bottom-[14.27px] content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px]" data-node-id="I1:20280;996:4894">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4895">
                          15min
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[193.31px] w-[278.995px]" data-node-id="I1:20280;996:4899">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20280;996:4900">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20280;996:4901">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse39} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20280;996:4903">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4904">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20280;996:4905" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Elv King
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4906" style={{ fontVariationSettings: '"wdth" 100' }}>
                          wow wow wow wow
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20280;996:4907">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4908">
                          1day
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[256.34px] w-[278.995px]" data-node-id="I1:20280;996:4912">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20280;996:4913">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20280;996:4914">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse40} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20280;996:4915">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20280;996:4916">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4917">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20280;996:4918" style={{ fontVariationSettings: '"wdth" 100' }}>
                            James Grant
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4919" style={{ fontVariationSettings: '"wdth" 100' }}>
                          How was the party
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20280;996:4920">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4921">
                          1day
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20280;996:4922">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20280;996:4923">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-1.37px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:20280;996:4924">
                            1
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[319.36px] w-[278.995px]" data-node-id="I1:20280;996:4925">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20280;996:4926">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20280;996:4927">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse41} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20280;996:4928">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20280;996:4929">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4930">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20280;996:4931" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Mrs Grace Love
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4932" style={{ fontVariationSettings: '"wdth" 100' }}>
                          You have just won 10 million dollars, baby
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20280;996:4933">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4934">
                          5days
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20280;996:4935">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20280;996:4936">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-2.08px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:20280;996:4937">
                            2
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[382.38px] w-[278.995px]" data-node-id="I1:20280;996:4938">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20280;996:4939">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20280;996:4940">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse42} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20280;996:4942">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4943">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20280;996:4944" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Math Lee
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4945" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Bros I dey H o
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20280;996:4946">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4947">
                          1week
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[445.4px] w-[278.995px]" data-node-id="I1:20280;996:4951">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20280;996:4952">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20280;996:4953">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse43} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20280;996:4954">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20280;996:4955">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4956">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20280;996:4957" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Coutinho Flippe
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4958" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Huge one man, nice chating with you
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20280;996:4959">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4960">
                          3weeks
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white h-[39.654px] left-0 overflow-clip shadow-[0px_-1.416px_2.832px_0px_#8a8a8a40] top-[485.76px] w-[303.07px]" data-node-id="I1:20280;996:4964" data-name="home">
                      <div className="absolute content-stretch flex gap-[82.141px] items-start left-[31.16px] top-[7.79px]" data-node-id="I1:20280;996:4965">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4966" data-name="vuesax/linear/message-text">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4967" data-name="vuesax/linear/profile-circle">
                            <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20280;996:4968" data-name="profile-circle">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfileCircle1} />
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4973" data-name="vuesax/linear/message-text">
                          <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20280;996:4974" data-name="message-text">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMessageText} />
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4979" data-name="vuesax/linear/message-text">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4980" data-name="vuesax/linear/youtube">
                            <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20280;996:4981" data-name="youtube">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgYoutube} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bg-[#9a48ec] h-[2.124px] left-[129.58px] top-0 w-[41.778px]" data-node-id="I1:20280;996:4986" />
                    </div>
                  </div>
                  <div className="absolute bg-[#cfa4fa] content-stretch flex gap-[7.081px] items-start left-[11.33px] px-[10.622px] py-[5.665px] rounded-[16px] top-[65.15px] w-[280.411px]" data-node-id="I1:20280;996:4987">
                    <div className="absolute contents inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:20280;996:4988" data-name="vuesax/linear/search-normal">
                      <div className="absolute inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:20280;996:4989" data-name="search-normal">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearchNormal1} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20280;996:4993" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Search message
                    </p>
                  </div>
                  <div className="absolute content-stretch flex gap-[96.303px] items-center left-[11.33px] top-[4.25px]" data-node-id="I1:20280;996:4994">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:4995" data-name="vuesax/linear/menu">
                      <div className="relative shrink-0 size-[21.951px]" data-node-id="I1:20280;996:4996" data-name="menu">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20280;996:5001">
                      <div className="relative shrink-0 size-[35.405px]" data-node-id="I1:20280;996:5002">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="35.405" src={imgEllipse32} width="35.405" />
                      </div>
                      <div className="absolute left-[34.7px] size-[7.789px] top-[29.74px]" data-node-id="I1:20280;996:5003">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse33} />
                      </div>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20280;996:5004" data-name="vuesax/linear/notification">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20280;996:5005" data-name="notification">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotification} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-[#000d1d] h-[597.644px] left-[-4.96px] overflow-auto top-[-11.33px] w-[276.162px]" data-node-id="I1:20280;1095:4406" data-name="Home">
                <div className="absolute content-stretch flex items-start left-[9.91px] p-[7.081px] top-[257.04px]" data-node-id="I1:20280;1095:4407">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20280;1095:4408" style={{ fontVariationSettings: '"wdth" 100' }}>
                    What would you like to do
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] h-[259.168px] items-end left-[16.99px] overflow-x-clip overflow-y-auto top-[283.95px]" data-node-id="I1:20280;1095:4409">
                  <div className="content-stretch flex gap-[16.286px] items-start relative shrink-0" data-node-id="I1:20280;1095:4410">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20280;1095:4411" data-name="customer care">
                      <div className="absolute content-stretch flex items-start left-[4.96px] p-[4.249px] top-[11.33px]" data-node-id="I1:20280;1095:4412" data-name="healthicons:call-centre">
                        <div className="relative shrink-0 size-[25.491px]" data-node-id="I1:20280;1095:4413" data-name="Group">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup29} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20280;1095:4416">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20280;1095:4417" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Customer Care
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20280;1095:4418" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Our customer care service line is available from 8 -9pm week days and 9 - 5 weekends - tap to call us today
                      </p>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20280;1095:4419">
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[11.33px] left-[8.5px] text-[#0a46a8] text-[12px] top-[47.44px] whitespace-nowrap" data-node-id="I1:20280;1095:4420" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[63.02px] w-[89.93px]" data-node-id="I1:20280;1095:4421" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Request for a driver to pick up or deliver your package for you
                      </p>
                      <div className="absolute h-[23.868px] left-[8.5px] top-[19.12px] w-[28.441px]" data-node-id="I1:20280;1095:4422" data-name="codicon:package">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCodiconPackage} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20280;1095:4424">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20280;1095:4425" data-name="fund wallet">
                      <div className="absolute h-[26.2px] left-[8.5px] top-[16.29px] w-[24.178px]" data-node-id="I1:20280;1095:4426" data-name="healthicons:call-centre">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthiconsCallCentre} />
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20280;1095:4428">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20280;1095:4429" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Fund your wallet
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20280;1095:4430" style={{ fontVariationSettings: '"wdth" 100' }}>
                        To fund your wallet is as easy as ABC, make use of our fast technology and top-up your wallet today
                      </p>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20280;1095:4431" data-name="driver">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20280;1095:4432">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20280;1095:4433" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Book a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20280;1095:4434" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search for available rider within your area
                      </p>
                      <div className="absolute inset-[17.61%_62.8%_61.64%_7.55%]" data-node-id="I1:20280;1095:4435" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20280;1095:4436">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20280;1095:4437" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20280;1095:4438">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20280;1095:4439" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enroll as a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20280;1095:4440" style={{ fontVariationSettings: '"wdth" 100' }}>
                        A chance for you to earn as you become one of our delivery agents, enroll and get the necessary trainings from our crew to get started.
                      </p>
                      <div className="absolute inset-[13.21%_68.83%_59.75%_7.55%]" data-node-id="I1:20280;1095:4441" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
                      </div>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20280;1095:4442" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20280;1095:4443">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20280;1095:4444" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Refer and earn
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20280;1095:4445" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Refer a friend to our platform and stand the chance of winning lots of goodies plus free delivery
                      </p>
                      <div className="absolute left-[8.5px] size-[29.741px] top-[16.29px]" data-node-id="I1:20280;1095:4446" data-name="carbon:two-person-lift">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[8.497px] items-start left-[16.99px] overflow-x-auto overflow-y-clip top-[198.27px] w-[242.173px]" data-node-id="I1:20280;1095:4450" data-name="ads">
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20280;1095:4451">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame50} />
                    </div>
                    <div className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[3.54px] text-[10px] text-white top-[12.04px] w-[49.568px]" data-node-id="I1:20280;1095:4452" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px] mb-0">Tech Meetup</p>
                      <p className="leading-[11.33px]">coming soon</p>
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[4.974px] left-[82.14px] text-[10px] text-white top-[36.82px] whitespace-nowrap" data-node-id="I1:20280;1095:4453" style={{ fontVariationSettings: '"wdth" 100' }}>
                      www.techmeetup
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20280;1095:4454">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame51} />
                    </div>
                    <div className="absolute bg-[#ed3a3a] content-stretch flex items-start left-[29.74px] opacity-70 p-[2.124px] rounded-[12px] top-[7.08px]" data-node-id="I1:20280;1095:4455">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] text-center w-[49.568px]" data-node-id="I1:20280;1095:4456" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Love Revolution
                      </p>
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20280;1095:4457">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame52} />
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20280;1095:4458">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame53} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[17.41px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:20280;1095:4459" style={{ fontVariationSettings: '"wdth" 100' }}>
                      The
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[94.93px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:20280;1095:4460" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Genius
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20280;1095:4461">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame54} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[56.82px] text-[#ed3a3a] text-[10px] text-center top-[16.29px] whitespace-nowrap" data-node-id="I1:20280;1095:4462" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Cooked Up
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[164.989px] items-center left-[17.7px] top-[181.98px]" data-node-id="I1:20280;1095:4463">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20280;1095:4464" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Special for you
                  </p>
                  <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20280;1095:4465" data-name="vuesax/linear/arrow-square-right">
                    <div className="absolute contents inset-0" data-node-id="I1:20280;1095:4466" data-name="vuesax/linear/arrow-square-right">
                      <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20280;1095:4467" data-name="arrow-square-right">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight8} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#000d1d] bottom-[-0.36px] h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] w-[276.162px]" data-node-id="I1:20280;1095:4471" data-name="Component 23">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20280;1095:4471;101:4679">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20280;1095:4471;101:4680">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20280;1095:4471;101:4681" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20280;1095:4471;101:4682" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20280;1095:4471;101:4690" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20280;1095:4471;101:4691">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20280;1095:4471;101:4692" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;1095:4471;101:4699" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20280;1095:4471;101:4700">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20280;1095:4471;101:4701" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20280;1095:4471;101:4702" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;1095:4471;101:4715" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20280;1095:4471;101:4716">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20280;1095:4471;101:4717" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20280;1095:4471;101:4718" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20280;1095:4471;101:4724" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[10.62px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20280;1095:4471;101:4725" />
                </div>
                <div className="absolute bg-[#001b3b] h-[64.438px] left-[16.99px] overflow-clip rounded-[6px] top-[89.93px] w-[241.465px]" data-node-id="I1:20280;1095:4473">
                  <div className="absolute left-[-26.2px] size-[86.389px] top-[32.57px]" data-node-id="I1:20280;1095:4474">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[21.243px] left-[8.5px] text-[16px] text-white top-[17.7px] whitespace-nowrap" data-node-id="I1:20280;1095:4475" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Hello Ken
                  </p>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[8.5px] text-[10px] text-white top-[36.11px] whitespace-nowrap" data-node-id="I1:20280;1095:4476" style={{ fontVariationSettings: '"wdth" 100' }}>
                    We trust you are having a great time
                  </p>
                  <div className="absolute left-[182.69px] size-[86.389px] top-[-43.9px]" data-node-id="I1:20280;1095:4477">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                  </div>
                  <div className="absolute left-[212.43px] size-[16.995px] top-[24.08px]" data-node-id="I1:20280;1095:4478" data-name="vuesax/linear/notification">
                    <div className="absolute contents inset-0" data-node-id="I1:20280;1095:4479" data-name="vuesax/linear/notification">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearNotification} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#001b3b] content-stretch flex gap-[7.081px] items-start left-[16.99px] pl-[8.497px] pr-[172.779px] py-[6.373px] rounded-[6px] top-[48.86px]" data-node-id="I1:20280;1095:4485">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20280;1095:4486" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Search services
                  </p>
                  <div className="-translate-y-1/2 absolute left-[225.89px] size-[8.497px] top-[calc(50%-0.37px)]" data-node-id="I1:20280;1095:4487" data-name="vuesax/linear/search-normal">
                    <div className="absolute contents inset-0" data-node-id="I1:20280;1095:4488" data-name="vuesax/linear/search-normal">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20280;1096:13207" data-name="Splash">
                <div className="absolute bg-white border-[#0a46a8] border-[0.708px] border-solid h-[597.644px] left-0 overflow-clip top-0 w-[276.162px]" data-node-id="I1:20280;1096:13208" data-name="Splash">
                  <div className="absolute bg-white h-[69.081px] left-[-0.71px] top-[-0.71px] w-[166.406px]" data-node-id="I1:20280;1096:13208;138:4880" />
                  <div className="absolute h-[54.918px] left-[61.61px] overflow-clip top-[270.5px] w-[152.243px]" data-node-id="I1:20280;1096:13208;138:4883" data-name="Frame">
                    <div className="absolute contents inset-0" data-node-id="I1:20280;1096:13208;138:4884" data-name="Group">
                      <div className="absolute inset-[0_0_0_32.58%]" data-node-id="I1:20280;1096:13208;138:4885" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                      </div>
                      <div className="absolute inset-[0.22%_70.84%_6.47%_0]" data-node-id="I1:20280;1096:13208;138:4899" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup30} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20281">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20282" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20283" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20284" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20286">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20287" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20287;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20287;39:566" data-name="блик" />
              <div className="absolute bg-white h-[655.709px] left-[-18.41px] top-[-40.36px] w-[303.07px]" data-node-id="I1:20287;996:4863" data-name="Chat">
                <div className="absolute bg-[#9a48ec] h-[623.844px] left-0 overflow-clip top-[31.86px] w-[303.07px]" data-node-id="I1:20287;996:4865">
                  <div className="absolute bg-white h-[521.168px] left-0 overflow-clip rounded-tl-[16px] rounded-tr-[16px] top-[102.68px] w-[303.07px]" data-node-id="I1:20287;996:4866">
                    <div className="absolute content-stretch flex gap-[140.206px] items-center left-[11.33px] top-[28.32px]" data-node-id="I1:20287;996:4867">
                      <div className="bg-[#efefef] content-stretch flex items-start px-[22.659px] py-[3.541px] relative rounded-[16px] shrink-0" data-node-id="I1:20287;996:4868">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4869" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Message
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[8.497px] items-center relative shrink-0" data-node-id="I1:20287;996:4870">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[14px] whitespace-nowrap" data-node-id="I1:20287;996:4871" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Active
                        </p>
                        <div className="relative shrink-0 size-[4.957px]" data-node-id="I1:20287;996:4872">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse34} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[67.27px] w-[278.995px]" data-node-id="I1:20287;996:4873">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20287;996:4874">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20287;996:4875">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse35} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20287;996:4876">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20287;996:4877">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4878">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20287;996:4879" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Favour Nwaeze
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4880" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Hello Ken, Hope you are doing great
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20287;996:4881">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4882">
                          5min
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20287;996:4883">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20287;996:4884">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[2.83px] not-italic text-[10px] text-white top-[1.42px] whitespace-nowrap" data-node-id="I1:20287;996:4885">
                            4
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[130.29px] w-[278.995px]" data-node-id="I1:20287;996:4886">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20287;996:4887">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20287;996:4888">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse38} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20287;996:4890">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4891">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20287;996:4892" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Dami Young
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4893" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Oh my goodness
                        </p>
                      </div>
                      <div className="absolute bottom-[14.27px] content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px]" data-node-id="I1:20287;996:4894">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4895">
                          15min
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[193.31px] w-[278.995px]" data-node-id="I1:20287;996:4899">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20287;996:4900">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20287;996:4901">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse39} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20287;996:4903">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4904">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20287;996:4905" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Elv King
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4906" style={{ fontVariationSettings: '"wdth" 100' }}>
                          wow wow wow wow
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20287;996:4907">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4908">
                          1day
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[256.34px] w-[278.995px]" data-node-id="I1:20287;996:4912">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20287;996:4913">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20287;996:4914">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse40} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20287;996:4915">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20287;996:4916">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4917">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20287;996:4918" style={{ fontVariationSettings: '"wdth" 100' }}>
                            James Grant
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4919" style={{ fontVariationSettings: '"wdth" 100' }}>
                          How was the party
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20287;996:4920">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4921">
                          1day
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20287;996:4922">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20287;996:4923">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-1.37px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:20287;996:4924">
                            1
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[319.36px] w-[278.995px]" data-node-id="I1:20287;996:4925">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20287;996:4926">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20287;996:4927">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse41} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20287;996:4928">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20287;996:4929">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4930">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20287;996:4931" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Mrs Grace Love
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4932" style={{ fontVariationSettings: '"wdth" 100' }}>
                          You have just won 10 million dollars, baby
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20287;996:4933">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4934">
                          5days
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20287;996:4935">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20287;996:4936">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-2.08px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:20287;996:4937">
                            2
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[382.38px] w-[278.995px]" data-node-id="I1:20287;996:4938">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20287;996:4939">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20287;996:4940">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse42} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20287;996:4942">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4943">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20287;996:4944" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Math Lee
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4945" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Bros I dey H o
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20287;996:4946">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4947">
                          1week
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[445.4px] w-[278.995px]" data-node-id="I1:20287;996:4951">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20287;996:4952">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20287;996:4953">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse43} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20287;996:4954">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20287;996:4955">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4956">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20287;996:4957" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Coutinho Flippe
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4958" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Huge one man, nice chating with you
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20287;996:4959">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4960">
                          3weeks
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white h-[39.654px] left-0 overflow-clip shadow-[0px_-1.416px_2.832px_0px_#8a8a8a40] top-[485.76px] w-[303.07px]" data-node-id="I1:20287;996:4964" data-name="home">
                      <div className="absolute content-stretch flex gap-[82.141px] items-start left-[31.16px] top-[7.79px]" data-node-id="I1:20287;996:4965">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4966" data-name="vuesax/linear/message-text">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4967" data-name="vuesax/linear/profile-circle">
                            <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20287;996:4968" data-name="profile-circle">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfileCircle1} />
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4973" data-name="vuesax/linear/message-text">
                          <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20287;996:4974" data-name="message-text">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMessageText} />
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4979" data-name="vuesax/linear/message-text">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4980" data-name="vuesax/linear/youtube">
                            <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20287;996:4981" data-name="youtube">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgYoutube} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bg-[#9a48ec] h-[2.124px] left-[129.58px] top-0 w-[41.778px]" data-node-id="I1:20287;996:4986" />
                    </div>
                  </div>
                  <div className="absolute bg-[#cfa4fa] content-stretch flex gap-[7.081px] items-start left-[11.33px] px-[10.622px] py-[5.665px] rounded-[16px] top-[65.15px] w-[280.411px]" data-node-id="I1:20287;996:4987">
                    <div className="absolute contents inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:20287;996:4988" data-name="vuesax/linear/search-normal">
                      <div className="absolute inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:20287;996:4989" data-name="search-normal">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearchNormal1} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20287;996:4993" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Search message
                    </p>
                  </div>
                  <div className="absolute content-stretch flex gap-[96.303px] items-center left-[11.33px] top-[4.25px]" data-node-id="I1:20287;996:4994">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:4995" data-name="vuesax/linear/menu">
                      <div className="relative shrink-0 size-[21.951px]" data-node-id="I1:20287;996:4996" data-name="menu">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20287;996:5001">
                      <div className="relative shrink-0 size-[35.405px]" data-node-id="I1:20287;996:5002">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="35.405" src={imgEllipse32} width="35.405" />
                      </div>
                      <div className="absolute left-[34.7px] size-[7.789px] top-[29.74px]" data-node-id="I1:20287;996:5003">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse33} />
                      </div>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20287;996:5004" data-name="vuesax/linear/notification">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20287;996:5005" data-name="notification">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotification} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-[#000d1d] h-[597.644px] left-[-4.96px] overflow-auto top-[-11.33px] w-[276.162px]" data-node-id="I1:20287;1095:4406" data-name="Home">
                <div className="absolute content-stretch flex items-start left-[9.91px] p-[7.081px] top-[257.04px]" data-node-id="I1:20287;1095:4407">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20287;1095:4408" style={{ fontVariationSettings: '"wdth" 100' }}>
                    What would you like to do
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] h-[259.168px] items-end left-[16.99px] overflow-x-clip overflow-y-auto top-[283.95px]" data-node-id="I1:20287;1095:4409">
                  <div className="content-stretch flex gap-[16.286px] items-start relative shrink-0" data-node-id="I1:20287;1095:4410">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20287;1095:4411" data-name="customer care">
                      <div className="absolute content-stretch flex items-start left-[4.96px] p-[4.249px] top-[11.33px]" data-node-id="I1:20287;1095:4412" data-name="healthicons:call-centre">
                        <div className="relative shrink-0 size-[25.491px]" data-node-id="I1:20287;1095:4413" data-name="Group">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup29} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20287;1095:4416">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20287;1095:4417" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Customer Care
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20287;1095:4418" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Our customer care service line is available from 8 -9pm week days and 9 - 5 weekends - tap to call us today
                      </p>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20287;1095:4419">
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[11.33px] left-[8.5px] text-[#0a46a8] text-[12px] top-[47.44px] whitespace-nowrap" data-node-id="I1:20287;1095:4420" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[63.02px] w-[89.93px]" data-node-id="I1:20287;1095:4421" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Request for a driver to pick up or deliver your package for you
                      </p>
                      <div className="absolute h-[23.868px] left-[8.5px] top-[19.12px] w-[28.441px]" data-node-id="I1:20287;1095:4422" data-name="codicon:package">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCodiconPackage} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20287;1095:4424">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20287;1095:4425" data-name="fund wallet">
                      <div className="absolute h-[26.2px] left-[8.5px] top-[16.29px] w-[24.178px]" data-node-id="I1:20287;1095:4426" data-name="healthicons:call-centre">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthiconsCallCentre} />
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20287;1095:4428">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20287;1095:4429" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Fund your wallet
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20287;1095:4430" style={{ fontVariationSettings: '"wdth" 100' }}>
                        To fund your wallet is as easy as ABC, make use of our fast technology and top-up your wallet today
                      </p>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20287;1095:4431" data-name="driver">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20287;1095:4432">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20287;1095:4433" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Book a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20287;1095:4434" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search for available rider within your area
                      </p>
                      <div className="absolute inset-[17.61%_62.8%_61.64%_7.55%]" data-node-id="I1:20287;1095:4435" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20287;1095:4436">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20287;1095:4437" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20287;1095:4438">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20287;1095:4439" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enroll as a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20287;1095:4440" style={{ fontVariationSettings: '"wdth" 100' }}>
                        A chance for you to earn as you become one of our delivery agents, enroll and get the necessary trainings from our crew to get started.
                      </p>
                      <div className="absolute inset-[13.21%_68.83%_59.75%_7.55%]" data-node-id="I1:20287;1095:4441" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
                      </div>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20287;1095:4442" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20287;1095:4443">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20287;1095:4444" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Refer and earn
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20287;1095:4445" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Refer a friend to our platform and stand the chance of winning lots of goodies plus free delivery
                      </p>
                      <div className="absolute left-[8.5px] size-[29.741px] top-[16.29px]" data-node-id="I1:20287;1095:4446" data-name="carbon:two-person-lift">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[8.497px] items-start left-[16.99px] overflow-x-auto overflow-y-clip top-[198.27px] w-[242.173px]" data-node-id="I1:20287;1095:4450" data-name="ads">
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20287;1095:4451">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame50} />
                    </div>
                    <div className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[3.54px] text-[10px] text-white top-[12.04px] w-[49.568px]" data-node-id="I1:20287;1095:4452" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px] mb-0">Tech Meetup</p>
                      <p className="leading-[11.33px]">coming soon</p>
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[4.974px] left-[82.14px] text-[10px] text-white top-[36.82px] whitespace-nowrap" data-node-id="I1:20287;1095:4453" style={{ fontVariationSettings: '"wdth" 100' }}>
                      www.techmeetup
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20287;1095:4454">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame51} />
                    </div>
                    <div className="absolute bg-[#ed3a3a] content-stretch flex items-start left-[29.74px] opacity-70 p-[2.124px] rounded-[12px] top-[7.08px]" data-node-id="I1:20287;1095:4455">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] text-center w-[49.568px]" data-node-id="I1:20287;1095:4456" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Love Revolution
                      </p>
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20287;1095:4457">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame52} />
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20287;1095:4458">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame53} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[17.41px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:20287;1095:4459" style={{ fontVariationSettings: '"wdth" 100' }}>
                      The
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[94.93px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:20287;1095:4460" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Genius
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20287;1095:4461">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame54} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[56.82px] text-[#ed3a3a] text-[10px] text-center top-[16.29px] whitespace-nowrap" data-node-id="I1:20287;1095:4462" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Cooked Up
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[164.989px] items-center left-[17.7px] top-[181.98px]" data-node-id="I1:20287;1095:4463">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20287;1095:4464" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Special for you
                  </p>
                  <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20287;1095:4465" data-name="vuesax/linear/arrow-square-right">
                    <div className="absolute contents inset-0" data-node-id="I1:20287;1095:4466" data-name="vuesax/linear/arrow-square-right">
                      <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20287;1095:4467" data-name="arrow-square-right">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight8} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#000d1d] bottom-[-0.36px] h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] w-[276.162px]" data-node-id="I1:20287;1095:4471" data-name="Component 23">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20287;1095:4471;101:4679">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20287;1095:4471;101:4680">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20287;1095:4471;101:4681" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20287;1095:4471;101:4682" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20287;1095:4471;101:4690" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20287;1095:4471;101:4691">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20287;1095:4471;101:4692" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;1095:4471;101:4699" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20287;1095:4471;101:4700">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20287;1095:4471;101:4701" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20287;1095:4471;101:4702" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;1095:4471;101:4715" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20287;1095:4471;101:4716">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20287;1095:4471;101:4717" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20287;1095:4471;101:4718" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20287;1095:4471;101:4724" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[10.62px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20287;1095:4471;101:4725" />
                </div>
                <div className="absolute bg-[#001b3b] h-[64.438px] left-[16.99px] overflow-clip rounded-[6px] top-[89.93px] w-[241.465px]" data-node-id="I1:20287;1095:4473">
                  <div className="absolute left-[-26.2px] size-[86.389px] top-[32.57px]" data-node-id="I1:20287;1095:4474">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[21.243px] left-[8.5px] text-[16px] text-white top-[17.7px] whitespace-nowrap" data-node-id="I1:20287;1095:4475" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Hello Ken
                  </p>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[8.5px] text-[10px] text-white top-[36.11px] whitespace-nowrap" data-node-id="I1:20287;1095:4476" style={{ fontVariationSettings: '"wdth" 100' }}>
                    We trust you are having a great time
                  </p>
                  <div className="absolute left-[182.69px] size-[86.389px] top-[-43.9px]" data-node-id="I1:20287;1095:4477">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                  </div>
                  <div className="absolute left-[212.43px] size-[16.995px] top-[24.08px]" data-node-id="I1:20287;1095:4478" data-name="vuesax/linear/notification">
                    <div className="absolute contents inset-0" data-node-id="I1:20287;1095:4479" data-name="vuesax/linear/notification">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearNotification} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#001b3b] content-stretch flex gap-[7.081px] items-start left-[16.99px] pl-[8.497px] pr-[172.779px] py-[6.373px] rounded-[6px] top-[48.86px]" data-node-id="I1:20287;1095:4485">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20287;1095:4486" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Search services
                  </p>
                  <div className="-translate-y-1/2 absolute left-[225.89px] size-[8.497px] top-[calc(50%-0.37px)]" data-node-id="I1:20287;1095:4487" data-name="vuesax/linear/search-normal">
                    <div className="absolute contents inset-0" data-node-id="I1:20287;1095:4488" data-name="vuesax/linear/search-normal">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20287;1096:13207" data-name="Splash">
                <div className="absolute bg-white border-[#0a46a8] border-[0.708px] border-solid h-[597.644px] left-0 overflow-clip top-0 w-[276.162px]" data-node-id="I1:20287;1096:13208" data-name="Splash">
                  <div className="absolute bg-white h-[69.081px] left-[-0.71px] top-[-0.71px] w-[166.406px]" data-node-id="I1:20287;1096:13208;138:4880" />
                  <div className="absolute h-[54.918px] left-[61.61px] overflow-clip top-[270.5px] w-[152.243px]" data-node-id="I1:20287;1096:13208;138:4883" data-name="Frame">
                    <div className="absolute contents inset-0" data-node-id="I1:20287;1096:13208;138:4884" data-name="Group">
                      <div className="absolute inset-[0_0_0_32.58%]" data-node-id="I1:20287;1096:13208;138:4885" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                      </div>
                      <div className="absolute inset-[0.22%_70.84%_6.47%_0]" data-node-id="I1:20287;1096:13208;138:4899" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup30} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20287;1096:21616" data-name="Onboarding 1">
                <div className="absolute content-stretch flex flex-col gap-[58.065px] items-center left-[16.99px] top-[357.59px]" data-node-id="I1:20287;1096:21618">
                  <div className="content-stretch flex flex-col gap-[30.449px] items-center relative shrink-0" data-node-id="I1:20287;1096:21619">
                    <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="I1:20287;1096:21620">
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20287;1096:21621">
                        <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[16.995px] relative shrink-0 text-[#0a46a8] text-[16px] text-center w-[203.227px]" data-node-id="I1:20287;1096:21622" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Quick Delivery At Your Doorstep
                        </p>
                      </div>
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20287;1096:21623">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#1f2430] text-[12px] text-center w-[191.897px]" data-node-id="I1:20287;1096:21624" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enjoy quick pick-up and delivery to your destination
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[5.948px] items-start relative shrink-0" data-node-id="I1:20287;1096:21625">
                      <div className="bg-[#0a46a8] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20287;1096:21626" />
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20287;1096:21627" />
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20287;1096:21628" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[163.573px] items-start relative shrink-0" data-node-id="I1:20287;1096:21629">
                    <div className="border-[#0a46a8] border-[0.708px] border-solid content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20287;1096:21630" data-name="Button 6">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20287;1096:21630;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Skip
                      </p>
                    </div>
                    <div className="bg-[#0a46a8] content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20287;1096:21631" data-name="Button 5">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:20287;1096:21631;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Next
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-[16.29px] overflow-clip size-[245.006px] top-[78.6px]" data-node-id="I1:20287;1096:21632" data-name="In no time-pana 1">
                  <div className="absolute inset-[8.5%_12.37%_7%_7.62%]" data-node-id="I1:20287;1096:21633" data-name="freepik--background-complete--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikBackgroundCompleteInject2} />
                  </div>
                  <div className="absolute inset-[92.95%_6.15%_6.95%_5.75%]" data-node-id="I1:20287;1096:21696" data-name="freepik--Floor--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikFloorInject2} />
                  </div>
                  <div className="absolute inset-[17.32%_13.48%_22.94%_43.53%]" data-node-id="I1:20287;1096:21698" data-name="freepik--Device--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikDeviceInject2} />
                  </div>
                  <div className="absolute inset-[25.25%_22.39%_39.62%_39.18%]" data-node-id="I1:20287;1096:21718" data-name="freepik--character-2--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikCharacter2Inject2} />
                  </div>
                  <div className="absolute inset-[24.52%_57.18%_7%_7.25%]" data-node-id="I1:20287;1096:21769" data-name="freepik--character-1--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikCharacter1Inject2} />
                  </div>
                  <div className="absolute inset-[32.41%_65.89%_56.61%_24.6%]" data-node-id="I1:20287;1096:21837" data-name="freepik--speech-bubble--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikSpeechBubbleInject2} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20288">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20289" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20290" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20291" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20293">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20294" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20294;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20294;39:566" data-name="блик" />
              <div className="absolute bg-white h-[655.709px] left-[-18.41px] top-[-40.36px] w-[303.07px]" data-node-id="I1:20294;996:4863" data-name="Chat">
                <div className="absolute bg-[#9a48ec] h-[623.844px] left-0 overflow-clip top-[31.86px] w-[303.07px]" data-node-id="I1:20294;996:4865">
                  <div className="absolute bg-white h-[521.168px] left-0 overflow-clip rounded-tl-[16px] rounded-tr-[16px] top-[102.68px] w-[303.07px]" data-node-id="I1:20294;996:4866">
                    <div className="absolute content-stretch flex gap-[140.206px] items-center left-[11.33px] top-[28.32px]" data-node-id="I1:20294;996:4867">
                      <div className="bg-[#efefef] content-stretch flex items-start px-[22.659px] py-[3.541px] relative rounded-[16px] shrink-0" data-node-id="I1:20294;996:4868">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4869" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Message
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[8.497px] items-center relative shrink-0" data-node-id="I1:20294;996:4870">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[14px] whitespace-nowrap" data-node-id="I1:20294;996:4871" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Active
                        </p>
                        <div className="relative shrink-0 size-[4.957px]" data-node-id="I1:20294;996:4872">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse34} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[67.27px] w-[278.995px]" data-node-id="I1:20294;996:4873">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20294;996:4874">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20294;996:4875">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse35} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20294;996:4876">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20294;996:4877">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4878">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20294;996:4879" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Favour Nwaeze
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4880" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Hello Ken, Hope you are doing great
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20294;996:4881">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4882">
                          5min
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20294;996:4883">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20294;996:4884">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[2.83px] not-italic text-[10px] text-white top-[1.42px] whitespace-nowrap" data-node-id="I1:20294;996:4885">
                            4
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[130.29px] w-[278.995px]" data-node-id="I1:20294;996:4886">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20294;996:4887">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20294;996:4888">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse38} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20294;996:4890">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4891">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20294;996:4892" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Dami Young
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4893" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Oh my goodness
                        </p>
                      </div>
                      <div className="absolute bottom-[14.27px] content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px]" data-node-id="I1:20294;996:4894">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4895">
                          15min
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[193.31px] w-[278.995px]" data-node-id="I1:20294;996:4899">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20294;996:4900">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20294;996:4901">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse39} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20294;996:4903">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4904">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20294;996:4905" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Elv King
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4906" style={{ fontVariationSettings: '"wdth" 100' }}>
                          wow wow wow wow
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20294;996:4907">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4908">
                          1day
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[256.34px] w-[278.995px]" data-node-id="I1:20294;996:4912">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20294;996:4913">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20294;996:4914">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse40} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20294;996:4915">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20294;996:4916">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4917">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20294;996:4918" style={{ fontVariationSettings: '"wdth" 100' }}>
                            James Grant
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4919" style={{ fontVariationSettings: '"wdth" 100' }}>
                          How was the party
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20294;996:4920">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4921">
                          1day
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20294;996:4922">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20294;996:4923">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-1.37px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:20294;996:4924">
                            1
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[319.36px] w-[278.995px]" data-node-id="I1:20294;996:4925">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20294;996:4926">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20294;996:4927">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse41} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20294;996:4928">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20294;996:4929">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4930">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20294;996:4931" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Mrs Grace Love
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4932" style={{ fontVariationSettings: '"wdth" 100' }}>
                          You have just won 10 million dollars, baby
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20294;996:4933">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4934">
                          5days
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20294;996:4935">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20294;996:4936">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-2.08px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:20294;996:4937">
                            2
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[382.38px] w-[278.995px]" data-node-id="I1:20294;996:4938">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20294;996:4939">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20294;996:4940">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse42} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20294;996:4942">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4943">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20294;996:4944" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Math Lee
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4945" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Bros I dey H o
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20294;996:4946">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4947">
                          1week
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[445.4px] w-[278.995px]" data-node-id="I1:20294;996:4951">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20294;996:4952">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20294;996:4953">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse43} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20294;996:4954">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20294;996:4955">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4956">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20294;996:4957" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Coutinho Flippe
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4958" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Huge one man, nice chating with you
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20294;996:4959">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4960">
                          3weeks
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white h-[39.654px] left-0 overflow-clip shadow-[0px_-1.416px_2.832px_0px_#8a8a8a40] top-[485.76px] w-[303.07px]" data-node-id="I1:20294;996:4964" data-name="home">
                      <div className="absolute content-stretch flex gap-[82.141px] items-start left-[31.16px] top-[7.79px]" data-node-id="I1:20294;996:4965">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4966" data-name="vuesax/linear/message-text">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4967" data-name="vuesax/linear/profile-circle">
                            <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20294;996:4968" data-name="profile-circle">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfileCircle1} />
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4973" data-name="vuesax/linear/message-text">
                          <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20294;996:4974" data-name="message-text">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMessageText} />
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4979" data-name="vuesax/linear/message-text">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4980" data-name="vuesax/linear/youtube">
                            <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20294;996:4981" data-name="youtube">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgYoutube} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bg-[#9a48ec] h-[2.124px] left-[129.58px] top-0 w-[41.778px]" data-node-id="I1:20294;996:4986" />
                    </div>
                  </div>
                  <div className="absolute bg-[#cfa4fa] content-stretch flex gap-[7.081px] items-start left-[11.33px] px-[10.622px] py-[5.665px] rounded-[16px] top-[65.15px] w-[280.411px]" data-node-id="I1:20294;996:4987">
                    <div className="absolute contents inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:20294;996:4988" data-name="vuesax/linear/search-normal">
                      <div className="absolute inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:20294;996:4989" data-name="search-normal">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearchNormal2} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20294;996:4993" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Search message
                    </p>
                  </div>
                  <div className="absolute content-stretch flex gap-[96.303px] items-center left-[11.33px] top-[4.25px]" data-node-id="I1:20294;996:4994">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:4995" data-name="vuesax/linear/menu">
                      <div className="relative shrink-0 size-[21.951px]" data-node-id="I1:20294;996:4996" data-name="menu">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20294;996:5001">
                      <div className="relative shrink-0 size-[35.405px]" data-node-id="I1:20294;996:5002">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="35.405" src={imgEllipse32} width="35.405" />
                      </div>
                      <div className="absolute left-[34.7px] size-[7.789px] top-[29.74px]" data-node-id="I1:20294;996:5003">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse33} />
                      </div>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20294;996:5004" data-name="vuesax/linear/notification">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20294;996:5005" data-name="notification">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotification} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-[#000d1d] h-[597.644px] left-[-4.96px] overflow-auto top-[-11.33px] w-[276.162px]" data-node-id="I1:20294;1095:4406" data-name="Home">
                <div className="absolute content-stretch flex items-start left-[9.91px] p-[7.081px] top-[257.04px]" data-node-id="I1:20294;1095:4407">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20294;1095:4408" style={{ fontVariationSettings: '"wdth" 100' }}>
                    What would you like to do
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] h-[259.168px] items-end left-[16.99px] overflow-x-clip overflow-y-auto top-[283.95px]" data-node-id="I1:20294;1095:4409">
                  <div className="content-stretch flex gap-[16.286px] items-start relative shrink-0" data-node-id="I1:20294;1095:4410">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20294;1095:4411" data-name="customer care">
                      <div className="absolute content-stretch flex items-start left-[4.96px] p-[4.249px] top-[11.33px]" data-node-id="I1:20294;1095:4412" data-name="healthicons:call-centre">
                        <div className="relative shrink-0 size-[25.491px]" data-node-id="I1:20294;1095:4413" data-name="Group">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup29} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20294;1095:4416">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20294;1095:4417" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Customer Care
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20294;1095:4418" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Our customer care service line is available from 8 -9pm week days and 9 - 5 weekends - tap to call us today
                      </p>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20294;1095:4419">
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[11.33px] left-[8.5px] text-[#0a46a8] text-[12px] top-[47.44px] whitespace-nowrap" data-node-id="I1:20294;1095:4420" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[63.02px] w-[89.93px]" data-node-id="I1:20294;1095:4421" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Request for a driver to pick up or deliver your package for you
                      </p>
                      <div className="absolute h-[23.868px] left-[8.5px] top-[19.12px] w-[28.441px]" data-node-id="I1:20294;1095:4422" data-name="codicon:package">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCodiconPackage} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20294;1095:4424">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20294;1095:4425" data-name="fund wallet">
                      <div className="absolute h-[26.2px] left-[8.5px] top-[16.29px] w-[24.178px]" data-node-id="I1:20294;1095:4426" data-name="healthicons:call-centre">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthiconsCallCentre} />
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20294;1095:4428">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20294;1095:4429" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Fund your wallet
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20294;1095:4430" style={{ fontVariationSettings: '"wdth" 100' }}>
                        To fund your wallet is as easy as ABC, make use of our fast technology and top-up your wallet today
                      </p>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20294;1095:4431" data-name="driver">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20294;1095:4432">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20294;1095:4433" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Book a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20294;1095:4434" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search for available rider within your area
                      </p>
                      <div className="absolute inset-[17.61%_62.8%_61.64%_7.55%]" data-node-id="I1:20294;1095:4435" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20294;1095:4436">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20294;1095:4437" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20294;1095:4438">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20294;1095:4439" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enroll as a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20294;1095:4440" style={{ fontVariationSettings: '"wdth" 100' }}>
                        A chance for you to earn as you become one of our delivery agents, enroll and get the necessary trainings from our crew to get started.
                      </p>
                      <div className="absolute inset-[13.21%_68.83%_59.75%_7.55%]" data-node-id="I1:20294;1095:4441" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
                      </div>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20294;1095:4442" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20294;1095:4443">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20294;1095:4444" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Refer and earn
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20294;1095:4445" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Refer a friend to our platform and stand the chance of winning lots of goodies plus free delivery
                      </p>
                      <div className="absolute left-[8.5px] size-[29.741px] top-[16.29px]" data-node-id="I1:20294;1095:4446" data-name="carbon:two-person-lift">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[8.497px] items-start left-[16.99px] overflow-x-auto overflow-y-clip top-[198.27px] w-[242.173px]" data-node-id="I1:20294;1095:4450" data-name="ads">
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20294;1095:4451">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame50} />
                    </div>
                    <div className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[3.54px] text-[10px] text-white top-[12.04px] w-[49.568px]" data-node-id="I1:20294;1095:4452" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px] mb-0">Tech Meetup</p>
                      <p className="leading-[11.33px]">coming soon</p>
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[4.974px] left-[82.14px] text-[10px] text-white top-[36.82px] whitespace-nowrap" data-node-id="I1:20294;1095:4453" style={{ fontVariationSettings: '"wdth" 100' }}>
                      www.techmeetup
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20294;1095:4454">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame51} />
                    </div>
                    <div className="absolute bg-[#ed3a3a] content-stretch flex items-start left-[29.74px] opacity-70 p-[2.124px] rounded-[12px] top-[7.08px]" data-node-id="I1:20294;1095:4455">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] text-center w-[49.568px]" data-node-id="I1:20294;1095:4456" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Love Revolution
                      </p>
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20294;1095:4457">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame52} />
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20294;1095:4458">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame53} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[17.41px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:20294;1095:4459" style={{ fontVariationSettings: '"wdth" 100' }}>
                      The
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[94.93px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:20294;1095:4460" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Genius
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20294;1095:4461">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame54} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[56.82px] text-[#ed3a3a] text-[10px] text-center top-[16.29px] whitespace-nowrap" data-node-id="I1:20294;1095:4462" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Cooked Up
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[164.989px] items-center left-[17.7px] top-[181.98px]" data-node-id="I1:20294;1095:4463">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20294;1095:4464" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Special for you
                  </p>
                  <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20294;1095:4465" data-name="vuesax/linear/arrow-square-right">
                    <div className="absolute contents inset-0" data-node-id="I1:20294;1095:4466" data-name="vuesax/linear/arrow-square-right">
                      <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20294;1095:4467" data-name="arrow-square-right">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight8} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#000d1d] bottom-[-0.36px] h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] w-[276.162px]" data-node-id="I1:20294;1095:4471" data-name="Component 23">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20294;1095:4471;101:4679">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20294;1095:4471;101:4680">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20294;1095:4471;101:4681" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20294;1095:4471;101:4682" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20294;1095:4471;101:4690" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20294;1095:4471;101:4691">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20294;1095:4471;101:4692" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;1095:4471;101:4699" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20294;1095:4471;101:4700">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20294;1095:4471;101:4701" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20294;1095:4471;101:4702" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;1095:4471;101:4715" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20294;1095:4471;101:4716">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20294;1095:4471;101:4717" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20294;1095:4471;101:4718" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20294;1095:4471;101:4724" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[10.62px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20294;1095:4471;101:4725" />
                </div>
                <div className="absolute bg-[#001b3b] h-[64.438px] left-[16.99px] overflow-clip rounded-[6px] top-[89.93px] w-[241.465px]" data-node-id="I1:20294;1095:4473">
                  <div className="absolute left-[-26.2px] size-[86.389px] top-[32.57px]" data-node-id="I1:20294;1095:4474">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[21.243px] left-[8.5px] text-[16px] text-white top-[17.7px] whitespace-nowrap" data-node-id="I1:20294;1095:4475" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Hello Ken
                  </p>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[8.5px] text-[10px] text-white top-[36.11px] whitespace-nowrap" data-node-id="I1:20294;1095:4476" style={{ fontVariationSettings: '"wdth" 100' }}>
                    We trust you are having a great time
                  </p>
                  <div className="absolute left-[182.69px] size-[86.389px] top-[-43.9px]" data-node-id="I1:20294;1095:4477">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                  </div>
                  <div className="absolute left-[212.43px] size-[16.995px] top-[24.08px]" data-node-id="I1:20294;1095:4478" data-name="vuesax/linear/notification">
                    <div className="absolute contents inset-0" data-node-id="I1:20294;1095:4479" data-name="vuesax/linear/notification">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearNotification} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#001b3b] content-stretch flex gap-[7.081px] items-start left-[16.99px] pl-[8.497px] pr-[172.779px] py-[6.373px] rounded-[6px] top-[48.86px]" data-node-id="I1:20294;1095:4485">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20294;1095:4486" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Search services
                  </p>
                  <div className="-translate-y-1/2 absolute left-[225.89px] size-[8.497px] top-[calc(50%-0.37px)]" data-node-id="I1:20294;1095:4487" data-name="vuesax/linear/search-normal">
                    <div className="absolute contents inset-0" data-node-id="I1:20294;1095:4488" data-name="vuesax/linear/search-normal">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20294;1096:13207" data-name="Splash">
                <div className="absolute bg-white border-[#0a46a8] border-[0.708px] border-solid h-[597.644px] left-0 overflow-clip top-0 w-[276.162px]" data-node-id="I1:20294;1096:13208" data-name="Splash">
                  <div className="absolute bg-white h-[69.081px] left-[-0.71px] top-[-0.71px] w-[166.406px]" data-node-id="I1:20294;1096:13208;138:4880" />
                  <div className="absolute h-[54.918px] left-[61.61px] overflow-clip top-[270.5px] w-[152.243px]" data-node-id="I1:20294;1096:13208;138:4883" data-name="Frame">
                    <div className="absolute contents inset-0" data-node-id="I1:20294;1096:13208;138:4884" data-name="Group">
                      <div className="absolute inset-[0_0_0_32.58%]" data-node-id="I1:20294;1096:13208;138:4885" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                      </div>
                      <div className="absolute inset-[0.22%_70.84%_6.47%_0]" data-node-id="I1:20294;1096:13208;138:4899" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup30} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20294;1096:21616" data-name="Onboarding 1">
                <div className="absolute content-stretch flex flex-col gap-[58.065px] items-center left-[16.99px] top-[357.59px]" data-node-id="I1:20294;1096:21618">
                  <div className="content-stretch flex flex-col gap-[30.449px] items-center relative shrink-0" data-node-id="I1:20294;1096:21619">
                    <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="I1:20294;1096:21620">
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20294;1096:21621">
                        <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[16.995px] relative shrink-0 text-[#0a46a8] text-[16px] text-center w-[203.227px]" data-node-id="I1:20294;1096:21622" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Quick Delivery At Your Doorstep
                        </p>
                      </div>
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20294;1096:21623">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#1f2430] text-[12px] text-center w-[191.897px]" data-node-id="I1:20294;1096:21624" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enjoy quick pick-up and delivery to your destination
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[5.948px] items-start relative shrink-0" data-node-id="I1:20294;1096:21625">
                      <div className="bg-[#0a46a8] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20294;1096:21626" />
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20294;1096:21627" />
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20294;1096:21628" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[163.573px] items-start relative shrink-0" data-node-id="I1:20294;1096:21629">
                    <div className="border-[#0a46a8] border-[0.708px] border-solid content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20294;1096:21630" data-name="Button 6">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20294;1096:21630;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Skip
                      </p>
                    </div>
                    <div className="bg-[#0a46a8] content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20294;1096:21631" data-name="Button 5">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:20294;1096:21631;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Next
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-[16.29px] overflow-clip size-[245.006px] top-[78.6px]" data-node-id="I1:20294;1096:21632" data-name="In no time-pana 1">
                  <div className="absolute inset-[8.5%_12.37%_7%_7.62%]" data-node-id="I1:20294;1096:21633" data-name="freepik--background-complete--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikBackgroundCompleteInject2} />
                  </div>
                  <div className="absolute inset-[92.95%_6.15%_6.95%_5.75%]" data-node-id="I1:20294;1096:21696" data-name="freepik--Floor--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikFloorInject2} />
                  </div>
                  <div className="absolute inset-[17.32%_13.48%_22.94%_43.53%]" data-node-id="I1:20294;1096:21698" data-name="freepik--Device--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikDeviceInject2} />
                  </div>
                  <div className="absolute inset-[25.25%_22.39%_39.62%_39.18%]" data-node-id="I1:20294;1096:21718" data-name="freepik--character-2--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikCharacter2Inject2} />
                  </div>
                  <div className="absolute inset-[24.52%_57.18%_7%_7.25%]" data-node-id="I1:20294;1096:21769" data-name="freepik--character-1--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikCharacter1Inject3} />
                  </div>
                  <div className="absolute inset-[32.41%_65.89%_56.61%_24.6%]" data-node-id="I1:20294;1096:21837" data-name="freepik--speech-bubble--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikSpeechBubbleInject2} />
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20294;1096:36421" data-name="Onboarding 4">
                <div className="absolute content-stretch flex flex-col gap-[58.065px] items-center left-[16.99px] top-[361.84px]" data-node-id="I1:20294;1096:36423">
                  <div className="content-stretch flex flex-col gap-[34.697px] items-center relative shrink-0" data-node-id="I1:20294;1096:36424">
                    <div className="content-stretch flex flex-col gap-[8.497px] items-end relative shrink-0" data-node-id="I1:20294;1096:36425">
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20294;1096:36426">
                        <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[16.995px] relative shrink-0 text-[#0a46a8] text-[16px] text-center w-[203.227px]" data-node-id="I1:20294;1096:36427" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Flexible Payment
                        </p>
                      </div>
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20294;1096:36428">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#1f2430] text-[12px] text-center w-[203.935px]" data-node-id="I1:20294;1096:36429" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Different modes of payment either before and after delivery without stress
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[5.948px] items-start relative shrink-0" data-node-id="I1:20294;1096:36430">
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20294;1096:36431" />
                      <div className="bg-[#0a46a8] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20294;1096:36432" />
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20294;1096:36433" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[163.573px] items-start relative shrink-0" data-node-id="I1:20294;1096:36434">
                    <div className="border-[#0a46a8] border-[0.708px] border-solid content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20294;1096:36435" data-name="Button 6">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20294;1096:36435;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Skip
                      </p>
                    </div>
                    <div className="bg-[#0a46a8] content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20294;1096:36436" data-name="Button 5">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:20294;1096:36436;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Next
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute contents inset-[15.76%_-3.33%_46.81%_-5.38%]" data-node-id="I1:20294;1096:36437" data-name="documents/rafiki">
                  <div className="absolute inset-[15.76%_-3.33%_49.75%_-5.38%]" data-node-id="I1:20294;1096:36438" data-name="background-complete">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackgroundComplete} />
                  </div>
                  <div className="absolute inset-[18.31%_13.21%_57.39%_11.25%]" data-node-id="I1:20294;1096:36491" data-name="background-simple">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackgroundSimple} />
                  </div>
                  <div className="absolute inset-[50.92%_8.87%_46.81%_6.82%]" data-node-id="I1:20294;1096:36494" data-name="Shadow">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShadow} />
                  </div>
                  <div className="absolute contents inset-[23.92%_8.6%_48.09%_52.89%]" data-node-id="I1:20294;1096:36496" data-name="Character">
                    <div className="absolute inset-[26.48%_23.99%_69.83%_72.3%]" data-node-id="I1:20294;1096:36497" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector260} />
                    </div>
                    <div className="absolute inset-[29.23%_31.48%_68.49%_55.46%]" data-node-id="I1:20294;1096:36498" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector261} />
                    </div>
                    <div className="absolute inset-[28.74%_29.82%_69.13%_66.22%]" data-node-id="I1:20294;1096:36499" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector262} />
                    </div>
                    <div className="absolute inset-[28.74%_29.82%_69.13%_66.22%]" data-node-id="I1:20294;1096:36500" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector263} />
                    </div>
                    <div className="absolute inset-[28.17%_22.83%_66.44%_67.59%]" data-node-id="I1:20294;1096:36501" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector264} />
                    </div>
                    <div className="absolute inset-[28.17%_22.83%_66.44%_67.59%]" data-node-id="I1:20294;1096:36502" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector265} />
                    </div>
                    <div className="absolute inset-[25.9%_25.57%_72.84%_71.79%]" data-node-id="I1:20294;1096:36503" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector266} />
                    </div>
                    <div className="absolute inset-[25.9%_25.57%_72.84%_71.79%]" data-node-id="I1:20294;1096:36504" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector267} />
                    </div>
                    <div className="absolute inset-[49.27%_21.55%_48.87%_76.14%]" data-node-id="I1:20294;1096:36505" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector268} />
                    </div>
                    <div className="absolute inset-[47.15%_9.56%_51.03%_86.44%]" data-node-id="I1:20294;1096:36506" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector269} />
                    </div>
                    <div className="absolute inset-[49.27%_21.85%_49.67%_76.14%]" data-node-id="I1:20294;1096:36507" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector270} />
                    </div>
                    <div className="absolute inset-[47.15%_11.03%_51.85%_86.44%]" data-node-id="I1:20294;1096:36508" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector271} />
                    </div>
                    <div className="absolute inset-[33.12%_21.48%_49.92%_70.5%]" data-node-id="I1:20294;1096:36509" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector272} />
                    </div>
                    <div className="absolute inset-[33.12%_21.48%_49.92%_70.5%]" data-node-id="I1:20294;1096:36510" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector273} />
                    </div>
                    <div className="absolute inset-[35.32%_24.56%_59.83%_74.11%]" data-node-id="I1:20294;1096:36511" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector274} />
                    </div>
                    <div className="absolute inset-[32.95%_11.03%_51.94%_72.18%]" data-node-id="I1:20294;1096:36512" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector275} />
                    </div>
                    <div className="absolute inset-[32.95%_11.03%_51.94%_72.18%]" data-node-id="I1:20294;1096:36513" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector276} />
                    </div>
                    <div className="absolute inset-[25.01%_28.79%_72.25%_67.43%]" data-node-id="I1:20294;1096:36514" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector277} />
                    </div>
                    <div className="absolute inset-[29.49%_43.99%_69.54%_54.48%]" data-node-id="I1:20294;1096:36515" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector278} />
                    </div>
                    <div className="absolute inset-[29.32%_45.14%_69.78%_52.89%]" data-node-id="I1:20294;1096:36516" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector279} />
                    </div>
                    <div className="absolute inset-[48.18%_8.6%_49.85%_87.74%]" data-node-id="I1:20294;1096:36517" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector280} />
                    </div>
                    <div className="absolute inset-[51.02%_21%_48.09%_73.96%]" data-node-id="I1:20294;1096:36518" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector281} />
                    </div>
                    <div className="absolute inset-[29.76%_23.23%_67.86%_75.56%] mix-blend-multiply" data-node-id="I1:20294;1096:36519" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector282} />
                    </div>
                    <div className="absolute inset-[25.14%_25.14%_73.07%_70.68%]" data-node-id="I1:20294;1096:36520" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector283} />
                    </div>
                    <div className="absolute inset-[26.68%_26.55%_71.05%_70.19%]" data-node-id="I1:20294;1096:36521" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector284} />
                    </div>
                    <div className="absolute inset-[27.06%_28.04%_72.16%_70.9%]" data-node-id="I1:20294;1096:36522" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector285} />
                    </div>
                    <div className="absolute inset-[24.66%_27.26%_72.34%_67.91%]" data-node-id="I1:20294;1096:36523" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector286} />
                    </div>
                    <div className="absolute inset-[23.92%_25.93%_73.85%_69.35%]" data-node-id="I1:20294;1096:36524" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector287} />
                    </div>
                    <div className="absolute inset-[24.24%_27.82%_74.42%_67%]" data-node-id="I1:20294;1096:36525" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector288} />
                    </div>
                    <div className="absolute inset-[26.01%_26.89%_73.25%_71.98%]" data-node-id="I1:20294;1096:36526" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector289} />
                    </div>
                    <div className="absolute inset-[25.93%_29.84%_73.84%_69.83%]" data-node-id="I1:20294;1096:36527" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector290} />
                    </div>
                    <div className="absolute inset-[26.07%_31.36%_73.7%_68.31%]" data-node-id="I1:20294;1096:36528" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector291} />
                    </div>
                    <div className="absolute inset-[26.06%_31.53%_73.89%_68.12%]" data-node-id="I1:20294;1096:36529" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector292} />
                    </div>
                    <div className="absolute inset-[26.24%_30.74%_73.29%_68.77%]" data-node-id="I1:20294;1096:36530" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector293} />
                    </div>
                    <div className="absolute inset-[26.56%_29.31%_73.12%_69.79%]" data-node-id="I1:20294;1096:36531" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector294} />
                    </div>
                    <div className="absolute inset-[25.6%_29.42%_74.23%_69.78%]" data-node-id="I1:20294;1096:36532" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector295} />
                    </div>
                    <div className="absolute inset-[25.63%_31.64%_74.09%_67.71%]" data-node-id="I1:20294;1096:36533" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector296} />
                    </div>
                    <div className="absolute inset-[48.91%_11.38%_50.81%_87.82%]" data-node-id="I1:20294;1096:36534" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector297} />
                    </div>
                    <div className="absolute inset-[48.76%_11.37%_51.04%_87.81%]" data-node-id="I1:20294;1096:36535" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector298} />
                    </div>
                    <div className="absolute inset-[50.96%_23.41%_48.84%_75.52%]" data-node-id="I1:20294;1096:36536" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector299} />
                    </div>
                    <div className="absolute inset-[50.77%_23.41%_48.87%_75.92%]" data-node-id="I1:20294;1096:36537" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector300} />
                    </div>
                    <div className="absolute inset-[25.92%_30.01%_74.03%_69.64%]" data-node-id="I1:20294;1096:36538" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector301} />
                    </div>
                    <div className="absolute inset-[28.18%_24.86%_70.34%_68.85%]" data-node-id="I1:20294;1096:36539" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector302} />
                    </div>
                    <div className="absolute inset-[32.74%_22.38%_66.29%_70.11%]" data-node-id="I1:20294;1096:36540" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector303} />
                    </div>
                    <div className="absolute inset-[32.79%_23.34%_66.8%_76.1%]" data-node-id="I1:20294;1096:36541" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector304} />
                    </div>
                    <div className="absolute inset-[34.14%_27.39%_65.18%_70.84%]" data-node-id="I1:20294;1096:36542" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector305} />
                    </div>
                    <div className="absolute inset-[34.14%_28.94%_65.24%_69.16%]" data-node-id="I1:20294;1096:36543" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector306} />
                    </div>
                    <div className="absolute inset-[33.28%_28.81%_66.31%_70.63%]" data-node-id="I1:20294;1096:36544" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector307} />
                    </div>
                    <div className="absolute inset-[33.03%_26.08%_66.56%_73.36%]" data-node-id="I1:20294;1096:36545" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector308} />
                    </div>
                    <div className="absolute inset-[27.86%_26.78%_71.66%_70.98%]" data-node-id="I1:20294;1096:36546" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector309} />
                    </div>
                    <div className="absolute inset-[27.7%_26.72%_72%_72.55%]" data-node-id="I1:20294;1096:36547" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector310} />
                    </div>
                    <div className="absolute inset-[27.81%_26.37%_71.87%_72.93%]" data-node-id="I1:20294;1096:36548" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector311} />
                    </div>
                    <div className="absolute inset-[27.42%_26.02%_72.07%_73.05%]" data-node-id="I1:20294;1096:36549" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector312} />
                    </div>
                    <div className="absolute inset-[27.27%_26.49%_72.11%_72.89%]" data-node-id="I1:20294;1096:36550" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector313} />
                    </div>
                    <div className="absolute inset-[33.41%_11.83%_52.49%_77.19%]" data-node-id="I1:20294;1096:36551" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector314} />
                    </div>
                    <div className="absolute inset-[33.41%_11.83%_52.49%_77.19%]" data-node-id="I1:20294;1096:36552" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector315} />
                    </div>
                    <div className="absolute inset-[49.36%_21.04%_49.87%_75.42%]" data-node-id="I1:20294;1096:36553" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector316} />
                    </div>
                    <div className="absolute inset-[46.96%_10.86%_51.88%_85.87%]" data-node-id="I1:20294;1096:36554" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector317} />
                    </div>
                    <div className="absolute inset-[29.23%_21.99%_65.22%_71.89%]" data-node-id="I1:20294;1096:36555" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector318} />
                    </div>
                    <div className="absolute inset-[28.17%_21.89%_69.76%_74.96%]" data-node-id="I1:20294;1096:36556" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector319} />
                    </div>
                    <div className="absolute inset-[28.17%_21.89%_69.76%_74.96%]" data-node-id="I1:20294;1096:36557" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector320} />
                    </div>
                  </div>
                  <div className="absolute inset-[20.99%_19%_48.09%_10.16%]" data-node-id="I1:20294;1096:36558" data-name="Documents">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDocuments} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20295">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20296" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20297" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20298" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20300">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20301" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20301;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20301;39:566" data-name="блик" />
              <div className="absolute bg-white h-[655.709px] left-[-18.41px] top-[-40.36px] w-[303.07px]" data-node-id="I1:20301;996:4863" data-name="Chat">
                <div className="absolute bg-[#9a48ec] h-[623.844px] left-0 overflow-clip top-[31.86px] w-[303.07px]" data-node-id="I1:20301;996:4865">
                  <div className="absolute bg-white h-[521.168px] left-0 overflow-clip rounded-tl-[16px] rounded-tr-[16px] top-[102.68px] w-[303.07px]" data-node-id="I1:20301;996:4866">
                    <div className="absolute content-stretch flex gap-[140.206px] items-center left-[11.33px] top-[28.32px]" data-node-id="I1:20301;996:4867">
                      <div className="bg-[#efefef] content-stretch flex items-start px-[22.659px] py-[3.541px] relative rounded-[16px] shrink-0" data-node-id="I1:20301;996:4868">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4869" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Message
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[8.497px] items-center relative shrink-0" data-node-id="I1:20301;996:4870">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[14px] whitespace-nowrap" data-node-id="I1:20301;996:4871" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Active
                        </p>
                        <div className="relative shrink-0 size-[4.957px]" data-node-id="I1:20301;996:4872">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse34} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[67.27px] w-[278.995px]" data-node-id="I1:20301;996:4873">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20301;996:4874">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20301;996:4875">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse35} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20301;996:4876">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20301;996:4877">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4878">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20301;996:4879" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Favour Nwaeze
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4880" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Hello Ken, Hope you are doing great
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20301;996:4881">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4882">
                          5min
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20301;996:4883">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20301;996:4884">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[2.83px] not-italic text-[10px] text-white top-[1.42px] whitespace-nowrap" data-node-id="I1:20301;996:4885">
                            4
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[130.29px] w-[278.995px]" data-node-id="I1:20301;996:4886">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20301;996:4887">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20301;996:4888">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse38} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20301;996:4890">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4891">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20301;996:4892" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Dami Young
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4893" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Oh my goodness
                        </p>
                      </div>
                      <div className="absolute bottom-[14.27px] content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px]" data-node-id="I1:20301;996:4894">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4895">
                          15min
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[193.31px] w-[278.995px]" data-node-id="I1:20301;996:4899">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20301;996:4900">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20301;996:4901">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse39} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20301;996:4903">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4904">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20301;996:4905" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Elv King
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4906" style={{ fontVariationSettings: '"wdth" 100' }}>
                          wow wow wow wow
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20301;996:4907">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4908">
                          1day
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[256.34px] w-[278.995px]" data-node-id="I1:20301;996:4912">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20301;996:4913">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20301;996:4914">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse40} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20301;996:4915">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20301;996:4916">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4917">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20301;996:4918" style={{ fontVariationSettings: '"wdth" 100' }}>
                            James Grant
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4919" style={{ fontVariationSettings: '"wdth" 100' }}>
                          How was the party
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20301;996:4920">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4921">
                          1day
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20301;996:4922">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20301;996:4923">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-1.37px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:20301;996:4924">
                            1
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[319.36px] w-[278.995px]" data-node-id="I1:20301;996:4925">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20301;996:4926">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20301;996:4927">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse41} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20301;996:4928">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20301;996:4929">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4930">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20301;996:4931" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Mrs Grace Love
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4932" style={{ fontVariationSettings: '"wdth" 100' }}>
                          You have just won 10 million dollars, baby
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20301;996:4933">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4934">
                          5days
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20301;996:4935">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20301;996:4936">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-2.08px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:20301;996:4937">
                            2
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[382.38px] w-[278.995px]" data-node-id="I1:20301;996:4938">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20301;996:4939">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20301;996:4940">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse42} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20301;996:4942">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4943">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20301;996:4944" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Math Lee
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4945" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Bros I dey H o
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20301;996:4946">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4947">
                          1week
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[445.4px] w-[278.995px]" data-node-id="I1:20301;996:4951">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20301;996:4952">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20301;996:4953">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse43} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20301;996:4954">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20301;996:4955">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4956">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20301;996:4957" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Coutinho Flippe
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4958" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Huge one man, nice chating with you
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20301;996:4959">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4960">
                          3weeks
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white h-[39.654px] left-0 overflow-clip shadow-[0px_-1.416px_2.832px_0px_#8a8a8a40] top-[485.76px] w-[303.07px]" data-node-id="I1:20301;996:4964" data-name="home">
                      <div className="absolute content-stretch flex gap-[82.141px] items-start left-[31.16px] top-[7.79px]" data-node-id="I1:20301;996:4965">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4966" data-name="vuesax/linear/message-text">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4967" data-name="vuesax/linear/profile-circle">
                            <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20301;996:4968" data-name="profile-circle">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfileCircle1} />
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4973" data-name="vuesax/linear/message-text">
                          <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20301;996:4974" data-name="message-text">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMessageText} />
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4979" data-name="vuesax/linear/message-text">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4980" data-name="vuesax/linear/youtube">
                            <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20301;996:4981" data-name="youtube">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgYoutube} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bg-[#9a48ec] h-[2.124px] left-[129.58px] top-0 w-[41.778px]" data-node-id="I1:20301;996:4986" />
                    </div>
                  </div>
                  <div className="absolute bg-[#cfa4fa] content-stretch flex gap-[7.081px] items-start left-[11.33px] px-[10.622px] py-[5.665px] rounded-[16px] top-[65.15px] w-[280.411px]" data-node-id="I1:20301;996:4987">
                    <div className="absolute contents inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:20301;996:4988" data-name="vuesax/linear/search-normal">
                      <div className="absolute inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:20301;996:4989" data-name="search-normal">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearchNormal2} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20301;996:4993" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Search message
                    </p>
                  </div>
                  <div className="absolute content-stretch flex gap-[96.303px] items-center left-[11.33px] top-[4.25px]" data-node-id="I1:20301;996:4994">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:4995" data-name="vuesax/linear/menu">
                      <div className="relative shrink-0 size-[21.951px]" data-node-id="I1:20301;996:4996" data-name="menu">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20301;996:5001">
                      <div className="relative shrink-0 size-[35.405px]" data-node-id="I1:20301;996:5002">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="35.405" src={imgEllipse32} width="35.405" />
                      </div>
                      <div className="absolute left-[34.7px] size-[7.789px] top-[29.74px]" data-node-id="I1:20301;996:5003">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse33} />
                      </div>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;996:5004" data-name="vuesax/linear/notification">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20301;996:5005" data-name="notification">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotification} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-[#000d1d] h-[597.644px] left-[-4.96px] overflow-auto top-[-11.33px] w-[276.162px]" data-node-id="I1:20301;1095:4406" data-name="Home">
                <div className="absolute content-stretch flex items-start left-[9.91px] p-[7.081px] top-[257.04px]" data-node-id="I1:20301;1095:4407">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20301;1095:4408" style={{ fontVariationSettings: '"wdth" 100' }}>
                    What would you like to do
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] h-[259.168px] items-end left-[16.99px] overflow-x-clip overflow-y-auto top-[283.95px]" data-node-id="I1:20301;1095:4409">
                  <div className="content-stretch flex gap-[16.286px] items-start relative shrink-0" data-node-id="I1:20301;1095:4410">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20301;1095:4411" data-name="customer care">
                      <div className="absolute content-stretch flex items-start left-[4.96px] p-[4.249px] top-[11.33px]" data-node-id="I1:20301;1095:4412" data-name="healthicons:call-centre">
                        <div className="relative shrink-0 size-[25.491px]" data-node-id="I1:20301;1095:4413" data-name="Group">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup29} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20301;1095:4416">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20301;1095:4417" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Customer Care
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20301;1095:4418" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Our customer care service line is available from 8 -9pm week days and 9 - 5 weekends - tap to call us today
                      </p>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20301;1095:4419">
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[11.33px] left-[8.5px] text-[#0a46a8] text-[12px] top-[47.44px] whitespace-nowrap" data-node-id="I1:20301;1095:4420" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[63.02px] w-[89.93px]" data-node-id="I1:20301;1095:4421" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Request for a driver to pick up or deliver your package for you
                      </p>
                      <div className="absolute h-[23.868px] left-[8.5px] top-[19.12px] w-[28.441px]" data-node-id="I1:20301;1095:4422" data-name="codicon:package">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCodiconPackage} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20301;1095:4424">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20301;1095:4425" data-name="fund wallet">
                      <div className="absolute h-[26.2px] left-[8.5px] top-[16.29px] w-[24.178px]" data-node-id="I1:20301;1095:4426" data-name="healthicons:call-centre">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthiconsCallCentre} />
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20301;1095:4428">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20301;1095:4429" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Fund your wallet
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20301;1095:4430" style={{ fontVariationSettings: '"wdth" 100' }}>
                        To fund your wallet is as easy as ABC, make use of our fast technology and top-up your wallet today
                      </p>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20301;1095:4431" data-name="driver">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20301;1095:4432">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20301;1095:4433" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Book a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20301;1095:4434" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search for available rider within your area
                      </p>
                      <div className="absolute inset-[17.61%_62.8%_61.64%_7.55%]" data-node-id="I1:20301;1095:4435" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20301;1095:4436">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20301;1095:4437" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20301;1095:4438">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20301;1095:4439" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enroll as a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20301;1095:4440" style={{ fontVariationSettings: '"wdth" 100' }}>
                        A chance for you to earn as you become one of our delivery agents, enroll and get the necessary trainings from our crew to get started.
                      </p>
                      <div className="absolute inset-[13.21%_68.83%_59.75%_7.55%]" data-node-id="I1:20301;1095:4441" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
                      </div>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20301;1095:4442" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20301;1095:4443">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20301;1095:4444" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Refer and earn
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20301;1095:4445" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Refer a friend to our platform and stand the chance of winning lots of goodies plus free delivery
                      </p>
                      <div className="absolute left-[8.5px] size-[29.741px] top-[16.29px]" data-node-id="I1:20301;1095:4446" data-name="carbon:two-person-lift">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[8.497px] items-start left-[16.99px] overflow-x-auto overflow-y-clip top-[198.27px] w-[242.173px]" data-node-id="I1:20301;1095:4450" data-name="ads">
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20301;1095:4451">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame50} />
                    </div>
                    <div className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[3.54px] text-[10px] text-white top-[12.04px] w-[49.568px]" data-node-id="I1:20301;1095:4452" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px] mb-0">Tech Meetup</p>
                      <p className="leading-[11.33px]">coming soon</p>
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[4.974px] left-[82.14px] text-[10px] text-white top-[36.82px] whitespace-nowrap" data-node-id="I1:20301;1095:4453" style={{ fontVariationSettings: '"wdth" 100' }}>
                      www.techmeetup
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20301;1095:4454">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame51} />
                    </div>
                    <div className="absolute bg-[#ed3a3a] content-stretch flex items-start left-[29.74px] opacity-70 p-[2.124px] rounded-[12px] top-[7.08px]" data-node-id="I1:20301;1095:4455">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] text-center w-[49.568px]" data-node-id="I1:20301;1095:4456" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Love Revolution
                      </p>
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20301;1095:4457">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame52} />
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20301;1095:4458">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame53} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[17.41px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:20301;1095:4459" style={{ fontVariationSettings: '"wdth" 100' }}>
                      The
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[94.93px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:20301;1095:4460" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Genius
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20301;1095:4461">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame54} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[56.82px] text-[#ed3a3a] text-[10px] text-center top-[16.29px] whitespace-nowrap" data-node-id="I1:20301;1095:4462" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Cooked Up
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[164.989px] items-center left-[17.7px] top-[181.98px]" data-node-id="I1:20301;1095:4463">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20301;1095:4464" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Special for you
                  </p>
                  <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20301;1095:4465" data-name="vuesax/linear/arrow-square-right">
                    <div className="absolute contents inset-0" data-node-id="I1:20301;1095:4466" data-name="vuesax/linear/arrow-square-right">
                      <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20301;1095:4467" data-name="arrow-square-right">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight8} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#000d1d] bottom-[-0.36px] h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] w-[276.162px]" data-node-id="I1:20301;1095:4471" data-name="Component 23">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20301;1095:4471;101:4679">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20301;1095:4471;101:4680">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20301;1095:4471;101:4681" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20301;1095:4471;101:4682" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20301;1095:4471;101:4690" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20301;1095:4471;101:4691">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20301;1095:4471;101:4692" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;1095:4471;101:4699" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20301;1095:4471;101:4700">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20301;1095:4471;101:4701" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20301;1095:4471;101:4702" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;1095:4471;101:4715" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20301;1095:4471;101:4716">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20301;1095:4471;101:4717" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20301;1095:4471;101:4718" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;1095:4471;101:4724" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[10.62px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20301;1095:4471;101:4725" />
                </div>
                <div className="absolute bg-[#001b3b] h-[64.438px] left-[16.99px] overflow-clip rounded-[6px] top-[89.93px] w-[241.465px]" data-node-id="I1:20301;1095:4473">
                  <div className="absolute left-[-26.2px] size-[86.389px] top-[32.57px]" data-node-id="I1:20301;1095:4474">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[21.243px] left-[8.5px] text-[16px] text-white top-[17.7px] whitespace-nowrap" data-node-id="I1:20301;1095:4475" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Hello Ken
                  </p>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[8.5px] text-[10px] text-white top-[36.11px] whitespace-nowrap" data-node-id="I1:20301;1095:4476" style={{ fontVariationSettings: '"wdth" 100' }}>
                    We trust you are having a great time
                  </p>
                  <div className="absolute left-[182.69px] size-[86.389px] top-[-43.9px]" data-node-id="I1:20301;1095:4477">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                  </div>
                  <div className="absolute left-[212.43px] size-[16.995px] top-[24.08px]" data-node-id="I1:20301;1095:4478" data-name="vuesax/linear/notification">
                    <div className="absolute contents inset-0" data-node-id="I1:20301;1095:4479" data-name="vuesax/linear/notification">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearNotification} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#001b3b] content-stretch flex gap-[7.081px] items-start left-[16.99px] pl-[8.497px] pr-[172.779px] py-[6.373px] rounded-[6px] top-[48.86px]" data-node-id="I1:20301;1095:4485">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20301;1095:4486" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Search services
                  </p>
                  <div className="-translate-y-1/2 absolute left-[225.89px] size-[8.497px] top-[calc(50%-0.37px)]" data-node-id="I1:20301;1095:4487" data-name="vuesax/linear/search-normal">
                    <div className="absolute contents inset-0" data-node-id="I1:20301;1095:4488" data-name="vuesax/linear/search-normal">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20301;1096:13207" data-name="Splash">
                <div className="absolute bg-white border-[#0a46a8] border-[0.708px] border-solid h-[597.644px] left-0 overflow-clip top-0 w-[276.162px]" data-node-id="I1:20301;1096:13208" data-name="Splash">
                  <div className="absolute bg-white h-[69.081px] left-[-0.71px] top-[-0.71px] w-[166.406px]" data-node-id="I1:20301;1096:13208;138:4880" />
                  <div className="absolute h-[54.918px] left-[61.61px] overflow-clip top-[270.5px] w-[152.243px]" data-node-id="I1:20301;1096:13208;138:4883" data-name="Frame">
                    <div className="absolute contents inset-0" data-node-id="I1:20301;1096:13208;138:4884" data-name="Group">
                      <div className="absolute inset-[0_0_0_32.58%]" data-node-id="I1:20301;1096:13208;138:4885" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                      </div>
                      <div className="absolute inset-[0.22%_70.84%_6.47%_0]" data-node-id="I1:20301;1096:13208;138:4899" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup30} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20301;1096:21616" data-name="Onboarding 1">
                <div className="absolute content-stretch flex flex-col gap-[58.065px] items-center left-[16.99px] top-[357.59px]" data-node-id="I1:20301;1096:21618">
                  <div className="content-stretch flex flex-col gap-[30.449px] items-center relative shrink-0" data-node-id="I1:20301;1096:21619">
                    <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="I1:20301;1096:21620">
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20301;1096:21621">
                        <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[16.995px] relative shrink-0 text-[#0a46a8] text-[16px] text-center w-[203.227px]" data-node-id="I1:20301;1096:21622" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Quick Delivery At Your Doorstep
                        </p>
                      </div>
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20301;1096:21623">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#1f2430] text-[12px] text-center w-[191.897px]" data-node-id="I1:20301;1096:21624" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enjoy quick pick-up and delivery to your destination
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[5.948px] items-start relative shrink-0" data-node-id="I1:20301;1096:21625">
                      <div className="bg-[#0a46a8] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20301;1096:21626" />
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20301;1096:21627" />
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20301;1096:21628" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[163.573px] items-start relative shrink-0" data-node-id="I1:20301;1096:21629">
                    <div className="border-[#0a46a8] border-[0.708px] border-solid content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20301;1096:21630" data-name="Button 6">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20301;1096:21630;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Skip
                      </p>
                    </div>
                    <div className="bg-[#0a46a8] content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20301;1096:21631" data-name="Button 5">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:20301;1096:21631;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Next
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-[16.29px] overflow-clip size-[245.006px] top-[78.6px]" data-node-id="I1:20301;1096:21632" data-name="In no time-pana 1">
                  <div className="absolute inset-[8.5%_12.37%_7%_7.62%]" data-node-id="I1:20301;1096:21633" data-name="freepik--background-complete--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikBackgroundCompleteInject2} />
                  </div>
                  <div className="absolute inset-[92.95%_6.15%_6.95%_5.75%]" data-node-id="I1:20301;1096:21696" data-name="freepik--Floor--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikFloorInject2} />
                  </div>
                  <div className="absolute inset-[17.32%_13.48%_22.94%_43.53%]" data-node-id="I1:20301;1096:21698" data-name="freepik--Device--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikDeviceInject2} />
                  </div>
                  <div className="absolute inset-[25.25%_22.39%_39.62%_39.18%]" data-node-id="I1:20301;1096:21718" data-name="freepik--character-2--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikCharacter2Inject2} />
                  </div>
                  <div className="absolute inset-[24.52%_57.18%_7%_7.25%]" data-node-id="I1:20301;1096:21769" data-name="freepik--character-1--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikCharacter1Inject3} />
                  </div>
                  <div className="absolute inset-[32.41%_65.89%_56.61%_24.6%]" data-node-id="I1:20301;1096:21837" data-name="freepik--speech-bubble--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikSpeechBubbleInject2} />
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20301;1096:36421" data-name="Onboarding 4">
                <div className="absolute content-stretch flex flex-col gap-[58.065px] items-center left-[16.99px] top-[361.84px]" data-node-id="I1:20301;1096:36423">
                  <div className="content-stretch flex flex-col gap-[34.697px] items-center relative shrink-0" data-node-id="I1:20301;1096:36424">
                    <div className="content-stretch flex flex-col gap-[8.497px] items-end relative shrink-0" data-node-id="I1:20301;1096:36425">
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20301;1096:36426">
                        <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[16.995px] relative shrink-0 text-[#0a46a8] text-[16px] text-center w-[203.227px]" data-node-id="I1:20301;1096:36427" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Flexible Payment
                        </p>
                      </div>
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20301;1096:36428">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#1f2430] text-[12px] text-center w-[203.935px]" data-node-id="I1:20301;1096:36429" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Different modes of payment either before and after delivery without stress
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[5.948px] items-start relative shrink-0" data-node-id="I1:20301;1096:36430">
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20301;1096:36431" />
                      <div className="bg-[#0a46a8] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20301;1096:36432" />
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20301;1096:36433" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[163.573px] items-start relative shrink-0" data-node-id="I1:20301;1096:36434">
                    <div className="border-[#0a46a8] border-[0.708px] border-solid content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20301;1096:36435" data-name="Button 6">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20301;1096:36435;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Skip
                      </p>
                    </div>
                    <div className="bg-[#0a46a8] content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20301;1096:36436" data-name="Button 5">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:20301;1096:36436;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Next
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute contents inset-[15.76%_-3.33%_46.81%_-5.38%]" data-node-id="I1:20301;1096:36437" data-name="documents/rafiki">
                  <div className="absolute inset-[15.76%_-3.33%_49.75%_-5.38%]" data-node-id="I1:20301;1096:36438" data-name="background-complete">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackgroundComplete} />
                  </div>
                  <div className="absolute inset-[18.31%_13.21%_57.39%_11.25%]" data-node-id="I1:20301;1096:36491" data-name="background-simple">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackgroundSimple} />
                  </div>
                  <div className="absolute inset-[50.92%_8.87%_46.81%_6.82%]" data-node-id="I1:20301;1096:36494" data-name="Shadow">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShadow} />
                  </div>
                  <div className="absolute contents inset-[23.92%_8.6%_48.09%_52.89%]" data-node-id="I1:20301;1096:36496" data-name="Character">
                    <div className="absolute inset-[26.48%_23.99%_69.83%_72.3%]" data-node-id="I1:20301;1096:36497" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector260} />
                    </div>
                    <div className="absolute inset-[29.23%_31.48%_68.49%_55.46%]" data-node-id="I1:20301;1096:36498" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector261} />
                    </div>
                    <div className="absolute inset-[28.74%_29.82%_69.13%_66.22%]" data-node-id="I1:20301;1096:36499" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector262} />
                    </div>
                    <div className="absolute inset-[28.74%_29.82%_69.13%_66.22%]" data-node-id="I1:20301;1096:36500" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector263} />
                    </div>
                    <div className="absolute inset-[28.17%_22.83%_66.44%_67.59%]" data-node-id="I1:20301;1096:36501" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector264} />
                    </div>
                    <div className="absolute inset-[28.17%_22.83%_66.44%_67.59%]" data-node-id="I1:20301;1096:36502" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector265} />
                    </div>
                    <div className="absolute inset-[25.9%_25.57%_72.84%_71.79%]" data-node-id="I1:20301;1096:36503" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector266} />
                    </div>
                    <div className="absolute inset-[25.9%_25.57%_72.84%_71.79%]" data-node-id="I1:20301;1096:36504" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector267} />
                    </div>
                    <div className="absolute inset-[49.27%_21.55%_48.87%_76.14%]" data-node-id="I1:20301;1096:36505" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector268} />
                    </div>
                    <div className="absolute inset-[47.15%_9.56%_51.03%_86.44%]" data-node-id="I1:20301;1096:36506" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector269} />
                    </div>
                    <div className="absolute inset-[49.27%_21.85%_49.67%_76.14%]" data-node-id="I1:20301;1096:36507" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector270} />
                    </div>
                    <div className="absolute inset-[47.15%_11.03%_51.85%_86.44%]" data-node-id="I1:20301;1096:36508" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector271} />
                    </div>
                    <div className="absolute inset-[33.12%_21.48%_49.92%_70.5%]" data-node-id="I1:20301;1096:36509" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector272} />
                    </div>
                    <div className="absolute inset-[33.12%_21.48%_49.92%_70.5%]" data-node-id="I1:20301;1096:36510" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector273} />
                    </div>
                    <div className="absolute inset-[35.32%_24.56%_59.83%_74.11%]" data-node-id="I1:20301;1096:36511" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector274} />
                    </div>
                    <div className="absolute inset-[32.95%_11.03%_51.94%_72.18%]" data-node-id="I1:20301;1096:36512" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector275} />
                    </div>
                    <div className="absolute inset-[32.95%_11.03%_51.94%_72.18%]" data-node-id="I1:20301;1096:36513" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector276} />
                    </div>
                    <div className="absolute inset-[25.01%_28.79%_72.25%_67.43%]" data-node-id="I1:20301;1096:36514" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector277} />
                    </div>
                    <div className="absolute inset-[29.49%_43.99%_69.54%_54.48%]" data-node-id="I1:20301;1096:36515" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector278} />
                    </div>
                    <div className="absolute inset-[29.32%_45.14%_69.78%_52.89%]" data-node-id="I1:20301;1096:36516" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector279} />
                    </div>
                    <div className="absolute inset-[48.18%_8.6%_49.85%_87.74%]" data-node-id="I1:20301;1096:36517" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector280} />
                    </div>
                    <div className="absolute inset-[51.02%_21%_48.09%_73.96%]" data-node-id="I1:20301;1096:36518" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector281} />
                    </div>
                    <div className="absolute inset-[29.76%_23.23%_67.86%_75.56%] mix-blend-multiply" data-node-id="I1:20301;1096:36519" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector282} />
                    </div>
                    <div className="absolute inset-[25.14%_25.14%_73.07%_70.68%]" data-node-id="I1:20301;1096:36520" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector283} />
                    </div>
                    <div className="absolute inset-[26.68%_26.55%_71.05%_70.19%]" data-node-id="I1:20301;1096:36521" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector284} />
                    </div>
                    <div className="absolute inset-[27.06%_28.04%_72.16%_70.9%]" data-node-id="I1:20301;1096:36522" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector285} />
                    </div>
                    <div className="absolute inset-[24.66%_27.26%_72.34%_67.91%]" data-node-id="I1:20301;1096:36523" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector286} />
                    </div>
                    <div className="absolute inset-[23.92%_25.93%_73.85%_69.35%]" data-node-id="I1:20301;1096:36524" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector287} />
                    </div>
                    <div className="absolute inset-[24.24%_27.82%_74.42%_67%]" data-node-id="I1:20301;1096:36525" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector288} />
                    </div>
                    <div className="absolute inset-[26.01%_26.89%_73.25%_71.98%]" data-node-id="I1:20301;1096:36526" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector289} />
                    </div>
                    <div className="absolute inset-[25.93%_29.84%_73.84%_69.83%]" data-node-id="I1:20301;1096:36527" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector290} />
                    </div>
                    <div className="absolute inset-[26.07%_31.36%_73.7%_68.31%]" data-node-id="I1:20301;1096:36528" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector291} />
                    </div>
                    <div className="absolute inset-[26.06%_31.53%_73.89%_68.12%]" data-node-id="I1:20301;1096:36529" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector292} />
                    </div>
                    <div className="absolute inset-[26.24%_30.74%_73.29%_68.77%]" data-node-id="I1:20301;1096:36530" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector293} />
                    </div>
                    <div className="absolute inset-[26.56%_29.31%_73.12%_69.79%]" data-node-id="I1:20301;1096:36531" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector294} />
                    </div>
                    <div className="absolute inset-[25.6%_29.42%_74.23%_69.78%]" data-node-id="I1:20301;1096:36532" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector295} />
                    </div>
                    <div className="absolute inset-[25.63%_31.64%_74.09%_67.71%]" data-node-id="I1:20301;1096:36533" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector296} />
                    </div>
                    <div className="absolute inset-[48.91%_11.38%_50.81%_87.82%]" data-node-id="I1:20301;1096:36534" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector297} />
                    </div>
                    <div className="absolute inset-[48.76%_11.37%_51.04%_87.81%]" data-node-id="I1:20301;1096:36535" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector298} />
                    </div>
                    <div className="absolute inset-[50.96%_23.41%_48.84%_75.52%]" data-node-id="I1:20301;1096:36536" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector299} />
                    </div>
                    <div className="absolute inset-[50.77%_23.41%_48.87%_75.92%]" data-node-id="I1:20301;1096:36537" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector300} />
                    </div>
                    <div className="absolute inset-[25.92%_30.01%_74.03%_69.64%]" data-node-id="I1:20301;1096:36538" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector301} />
                    </div>
                    <div className="absolute inset-[28.18%_24.86%_70.34%_68.85%]" data-node-id="I1:20301;1096:36539" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector302} />
                    </div>
                    <div className="absolute inset-[32.74%_22.38%_66.29%_70.11%]" data-node-id="I1:20301;1096:36540" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector303} />
                    </div>
                    <div className="absolute inset-[32.79%_23.34%_66.8%_76.1%]" data-node-id="I1:20301;1096:36541" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector304} />
                    </div>
                    <div className="absolute inset-[34.14%_27.39%_65.18%_70.84%]" data-node-id="I1:20301;1096:36542" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector305} />
                    </div>
                    <div className="absolute inset-[34.14%_28.94%_65.24%_69.16%]" data-node-id="I1:20301;1096:36543" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector306} />
                    </div>
                    <div className="absolute inset-[33.28%_28.81%_66.31%_70.63%]" data-node-id="I1:20301;1096:36544" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector307} />
                    </div>
                    <div className="absolute inset-[33.03%_26.08%_66.56%_73.36%]" data-node-id="I1:20301;1096:36545" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector308} />
                    </div>
                    <div className="absolute inset-[27.86%_26.78%_71.66%_70.98%]" data-node-id="I1:20301;1096:36546" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector309} />
                    </div>
                    <div className="absolute inset-[27.7%_26.72%_72%_72.55%]" data-node-id="I1:20301;1096:36547" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector310} />
                    </div>
                    <div className="absolute inset-[27.81%_26.37%_71.87%_72.93%]" data-node-id="I1:20301;1096:36548" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector311} />
                    </div>
                    <div className="absolute inset-[27.42%_26.02%_72.07%_73.05%]" data-node-id="I1:20301;1096:36549" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector312} />
                    </div>
                    <div className="absolute inset-[27.27%_26.49%_72.11%_72.89%]" data-node-id="I1:20301;1096:36550" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector313} />
                    </div>
                    <div className="absolute inset-[33.41%_11.83%_52.49%_77.19%]" data-node-id="I1:20301;1096:36551" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector314} />
                    </div>
                    <div className="absolute inset-[33.41%_11.83%_52.49%_77.19%]" data-node-id="I1:20301;1096:36552" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector315} />
                    </div>
                    <div className="absolute inset-[49.36%_21.04%_49.87%_75.42%]" data-node-id="I1:20301;1096:36553" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector316} />
                    </div>
                    <div className="absolute inset-[46.96%_10.86%_51.88%_85.87%]" data-node-id="I1:20301;1096:36554" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector317} />
                    </div>
                    <div className="absolute inset-[29.23%_21.99%_65.22%_71.89%]" data-node-id="I1:20301;1096:36555" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector318} />
                    </div>
                    <div className="absolute inset-[28.17%_21.89%_69.76%_74.96%]" data-node-id="I1:20301;1096:36556" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector319} />
                    </div>
                    <div className="absolute inset-[28.17%_21.89%_69.76%_74.96%]" data-node-id="I1:20301;1096:36557" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector320} />
                    </div>
                  </div>
                  <div className="absolute inset-[20.99%_19%_48.09%_10.16%]" data-node-id="I1:20301;1096:36558" data-name="Documents">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDocuments} />
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20301;1096:56539" data-name="Onboarding 3">
                <div className="absolute content-stretch flex flex-col gap-[34.697px] items-center left-[28.23px] top-[361.84px]" data-node-id="I1:20301;1096:56541">
                  <div className="content-stretch flex flex-col gap-[8.497px] items-start relative shrink-0" data-node-id="I1:20301;1096:56542">
                    <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20301;1096:56543">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[16.995px] relative shrink-0 text-[#0a46a8] text-[16px] text-center w-[203.227px]" data-node-id="I1:20301;1096:56544" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Real-time Tracking
                      </p>
                    </div>
                    <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20301;1096:56545">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#1f2430] text-[12px] text-center w-[213.141px]" data-node-id="I1:20301;1096:56546" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track your packages/items from the comfort of your home till final destination
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.948px] items-start relative shrink-0" data-node-id="I1:20301;1096:56547">
                    <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20301;1096:56548" />
                    <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20301;1096:56549" />
                    <div className="bg-[#0a46a8] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20301;1096:56550" />
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[514.79px]" data-node-id="I1:20301;1096:56551">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20301;1096:56552" data-name="signup">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20301;1096:56553" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Sign Up</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20301;1096:56554" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20301;1096:56555" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Already have an account?
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20301;1096:56556">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20301;1096:56557" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign in
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute contents inset-[17.77%_-2.55%_46.92%_0]" data-node-id="I1:20301;1096:56558" data-name="startup-life/rafiki">
                  <div className="absolute inset-[17.77%_-2.55%_49.39%_0]" data-node-id="I1:20301;1096:56559" data-name="background-complete">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackgroundComplete1} />
                  </div>
                  <div className="absolute inset-[26.59%_22.03%_52.37%_12.92%]" data-node-id="I1:20301;1096:56578" data-name="background-simple">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackgroundSimple1} />
                  </div>
                  <div className="absolute inset-[50.93%_8.96%_46.92%_11.51%]" data-node-id="I1:20301;1096:56581" data-name="Shadow">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShadow1} />
                  </div>
                  <div className="absolute inset-[42.01%_22.71%_50.68%_21.35%]" data-node-id="I1:20301;1096:56583" data-name="Rocket">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRocket} />
                  </div>
                  <div className="absolute inset-[19.72%_42.23%_57.03%_42.28%]" data-node-id="I1:20301;1096:56594" data-name="Character">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCharacter} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
        </div>
      </div>

      {/* Sign Up, Login, Forgot Password & OTP Screens */}
      <div className="flex flex-col gap-8 items-start w-full">
        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#1f2430]/10" data-node-id="1:20272">
          <div className="flex items-center gap-3">
            <span className="font-mono-meta text-xs font-medium text-[#0a46a8] bg-[#0a46a8]/10 px-2 py-0.5 rounded">02</span>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1f2430]" data-node-id="1:20273">
              Sign Up, Login, Forgot Password &amp; OTP Screens
            </h3>
          </div>
          <span className="text-sm text-[#717784]">Account creation, verification &amp; recovery</span>
        </div>
        <div data-gsap="hifi-grid" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-y-[12px] gap-x-[8px] place-items-center w-full max-w-[1600px]">
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20302">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20303" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20304" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20305" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20307">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20308" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20308;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20308;39:566" data-name="блик" />
              <div className="absolute bg-white h-[655.709px] left-[-18.41px] top-[-40.36px] w-[303.07px]" data-node-id="I1:20308;996:4863" data-name="Chat">
                <div className="absolute bg-[#9a48ec] h-[623.844px] left-0 overflow-clip top-[31.86px] w-[303.07px]" data-node-id="I1:20308;996:4865">
                  <div className="absolute bg-white h-[521.168px] left-0 overflow-clip rounded-tl-[16px] rounded-tr-[16px] top-[102.68px] w-[303.07px]" data-node-id="I1:20308;996:4866">
                    <div className="absolute content-stretch flex gap-[140.206px] items-center left-[11.33px] top-[28.32px]" data-node-id="I1:20308;996:4867">
                      <div className="bg-[#efefef] content-stretch flex items-start px-[22.659px] py-[3.541px] relative rounded-[16px] shrink-0" data-node-id="I1:20308;996:4868">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4869" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Message
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[8.497px] items-center relative shrink-0" data-node-id="I1:20308;996:4870">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[normal] relative shrink-0 text-[#9a48ec] text-[14px] whitespace-nowrap" data-node-id="I1:20308;996:4871" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Active
                        </p>
                        <div className="relative shrink-0 size-[4.957px]" data-node-id="I1:20308;996:4872">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse34} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[67.27px] w-[278.995px]" data-node-id="I1:20308;996:4873">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20308;996:4874">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20308;996:4875">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse35} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20308;996:4876">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20308;996:4877">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4878">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20308;996:4879" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Favour Nwaeze
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4880" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Hello Ken, Hope you are doing great
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20308;996:4881">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4882">
                          5min
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20308;996:4883">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20308;996:4884">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[2.83px] not-italic text-[10px] text-white top-[1.42px] whitespace-nowrap" data-node-id="I1:20308;996:4885">
                            4
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[130.29px] w-[278.995px]" data-node-id="I1:20308;996:4886">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20308;996:4887">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20308;996:4888">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse38} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20308;996:4890">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4891">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20308;996:4892" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Dami Young
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4893" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Oh my goodness
                        </p>
                      </div>
                      <div className="absolute bottom-[14.27px] content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px]" data-node-id="I1:20308;996:4894">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4895">
                          15min
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[193.31px] w-[278.995px]" data-node-id="I1:20308;996:4899">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20308;996:4900">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20308;996:4901">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse39} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20308;996:4903">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4904">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20308;996:4905" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Elv King
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4906" style={{ fontVariationSettings: '"wdth" 100' }}>
                          wow wow wow wow
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20308;996:4907">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4908">
                          1day
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[256.34px] w-[278.995px]" data-node-id="I1:20308;996:4912">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20308;996:4913">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20308;996:4914">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse40} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20308;996:4915">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20308;996:4916">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4917">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20308;996:4918" style={{ fontVariationSettings: '"wdth" 100' }}>
                            James Grant
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4919" style={{ fontVariationSettings: '"wdth" 100' }}>
                          How was the party
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20308;996:4920">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4921">
                          1day
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20308;996:4922">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20308;996:4923">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-1.37px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:20308;996:4924">
                            1
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[319.36px] w-[278.995px]" data-node-id="I1:20308;996:4925">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20308;996:4926">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20308;996:4927">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse41} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20308;996:4928">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20308;996:4929">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4930">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20308;996:4931" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Mrs Grace Love
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4932" style={{ fontVariationSettings: '"wdth" 100' }}>
                          You have just won 10 million dollars, baby
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20308;996:4933">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4934">
                          5days
                        </p>
                        <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20308;996:4935">
                          <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20308;996:4936">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse37} />
                          </div>
                          <p className="[word-break:break-word] absolute font-['Inter'] font-bold leading-[normal] left-[calc(50%-2.08px)] not-italic text-[10px] text-white top-[calc(50%-3.5px)] whitespace-nowrap" data-node-id="I1:20308;996:4937">
                            2
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[382.38px] w-[278.995px]" data-node-id="I1:20308;996:4938">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20308;996:4939">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20308;996:4940">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse42} width="38.946" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20308;996:4942">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4943">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20308;996:4944" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Math Lee
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4945" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Bros I dey H o
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20308;996:4946">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4947">
                          1week
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_2.124px_1.062px_#c1c1c140] flex gap-[7.081px] items-start left-[12.04px] pl-[2.832px] pr-[213.849px] top-[445.4px] w-[278.995px]" data-node-id="I1:20308;996:4951">
                      <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20308;996:4952">
                        <div className="relative shrink-0 size-[38.946px]" data-node-id="I1:20308;996:4953">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" height="38.946" src={imgEllipse43} width="38.946" />
                        </div>
                        <div className="absolute left-[38.95px] size-[7.081px] top-[33.28px]" data-node-id="I1:20308;996:4954">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse36} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[2.124px] items-start left-[58.06px] top-[14.16px]" data-node-id="I1:20308;996:4955">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4956">
                          <p className="[word-break:break-word] font-['Roboto'] font-semibold leading-[normal] relative shrink-0 text-[#4a505c] text-[12px] whitespace-nowrap" data-node-id="I1:20308;996:4957" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Coutinho Flippe
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4958" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Huge one man, nice chating with you
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4.249px] items-end justify-center right-[7.78px] top-[calc(50%+0.09px)]" data-node-id="I1:20308;996:4959">
                        <p className="[word-break:break-word] font-['Inter'] font-normal leading-[normal] not-italic relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4960">
                          3weeks
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white h-[39.654px] left-0 overflow-clip shadow-[0px_-1.416px_2.832px_0px_#8a8a8a40] top-[485.76px] w-[303.07px]" data-node-id="I1:20308;996:4964" data-name="home">
                      <div className="absolute content-stretch flex gap-[82.141px] items-start left-[31.16px] top-[7.79px]" data-node-id="I1:20308;996:4965">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4966" data-name="vuesax/linear/message-text">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4967" data-name="vuesax/linear/profile-circle">
                            <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20308;996:4968" data-name="profile-circle">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfileCircle1} />
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4973" data-name="vuesax/linear/message-text">
                          <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20308;996:4974" data-name="message-text">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMessageText} />
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4979" data-name="vuesax/linear/message-text">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4980" data-name="vuesax/linear/youtube">
                            <div className="relative shrink-0 size-[25.492px]" data-node-id="I1:20308;996:4981" data-name="youtube">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgYoutube} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bg-[#9a48ec] h-[2.124px] left-[129.58px] top-0 w-[41.778px]" data-node-id="I1:20308;996:4986" />
                    </div>
                  </div>
                  <div className="absolute bg-[#cfa4fa] content-stretch flex gap-[7.081px] items-start left-[11.33px] px-[10.622px] py-[5.665px] rounded-[16px] top-[65.15px] w-[280.411px]" data-node-id="I1:20308;996:4987">
                    <div className="absolute contents inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:20308;996:4988" data-name="vuesax/linear/search-normal">
                      <div className="absolute inset-[23.24%_5.56%_20.32%_90.15%]" data-node-id="I1:20308;996:4989" data-name="search-normal">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearchNormal1} />
                      </div>
                    </div>
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20308;996:4993" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Search message
                    </p>
                  </div>
                  <div className="absolute content-stretch flex gap-[96.303px] items-center left-[11.33px] top-[4.25px]" data-node-id="I1:20308;996:4994">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:4995" data-name="vuesax/linear/menu">
                      <div className="relative shrink-0 size-[21.951px]" data-node-id="I1:20308;996:4996" data-name="menu">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[7.081px] items-start p-[7.081px] relative shrink-0" data-node-id="I1:20308;996:5001">
                      <div className="relative shrink-0 size-[35.405px]" data-node-id="I1:20308;996:5002">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" height="35.405" src={imgEllipse32} width="35.405" />
                      </div>
                      <div className="absolute left-[34.7px] size-[7.789px] top-[29.74px]" data-node-id="I1:20308;996:5003">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse33} />
                      </div>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;996:5004" data-name="vuesax/linear/notification">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20308;996:5005" data-name="notification">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotification} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-[#000d1d] h-[597.644px] left-[-4.96px] overflow-auto top-[-11.33px] w-[276.162px]" data-node-id="I1:20308;1095:4406" data-name="Home">
                <div className="absolute content-stretch flex items-start left-[9.91px] p-[7.081px] top-[257.04px]" data-node-id="I1:20308;1095:4407">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1095:4408" style={{ fontVariationSettings: '"wdth" 100' }}>
                    What would you like to do
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] h-[259.168px] items-end left-[16.99px] overflow-x-clip overflow-y-auto top-[283.95px]" data-node-id="I1:20308;1095:4409">
                  <div className="content-stretch flex gap-[16.286px] items-start relative shrink-0" data-node-id="I1:20308;1095:4410">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20308;1095:4411" data-name="customer care">
                      <div className="absolute content-stretch flex items-start left-[4.96px] p-[4.249px] top-[11.33px]" data-node-id="I1:20308;1095:4412" data-name="healthicons:call-centre">
                        <div className="relative shrink-0 size-[25.491px]" data-node-id="I1:20308;1095:4413" data-name="Group">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup29} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20308;1095:4416">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20308;1095:4417" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Customer Care
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20308;1095:4418" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Our customer care service line is available from 8 -9pm week days and 9 - 5 weekends - tap to call us today
                      </p>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20308;1095:4419">
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[11.33px] left-[8.5px] text-[#0a46a8] text-[12px] top-[47.44px] whitespace-nowrap" data-node-id="I1:20308;1095:4420" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[63.02px] w-[89.93px]" data-node-id="I1:20308;1095:4421" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Request for a driver to pick up or deliver your package for you
                      </p>
                      <div className="absolute h-[23.868px] left-[8.5px] top-[19.12px] w-[28.441px]" data-node-id="I1:20308;1095:4422" data-name="codicon:package">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCodiconPackage} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20308;1095:4424">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20308;1095:4425" data-name="fund wallet">
                      <div className="absolute h-[26.2px] left-[8.5px] top-[16.29px] w-[24.178px]" data-node-id="I1:20308;1095:4426" data-name="healthicons:call-centre">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthiconsCallCentre} />
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20308;1095:4428">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20308;1095:4429" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Fund your wallet
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20308;1095:4430" style={{ fontVariationSettings: '"wdth" 100' }}>
                        To fund your wallet is as easy as ABC, make use of our fast technology and top-up your wallet today
                      </p>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20308;1095:4431" data-name="driver">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20308;1095:4432">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20308;1095:4433" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Book a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20308;1095:4434" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search for available rider within your area
                      </p>
                      <div className="absolute inset-[17.61%_62.8%_61.64%_7.55%]" data-node-id="I1:20308;1095:4435" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20308;1095:4436">
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20308;1095:4437" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20308;1095:4438">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20308;1095:4439" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enroll as a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20308;1095:4440" style={{ fontVariationSettings: '"wdth" 100' }}>
                        A chance for you to earn as you become one of our delivery agents, enroll and get the necessary trainings from our crew to get started.
                      </p>
                      <div className="absolute inset-[13.21%_68.83%_59.75%_7.55%]" data-node-id="I1:20308;1095:4441" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
                      </div>
                    </div>
                    <div className="bg-[#001b3b] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20308;1095:4442" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20308;1095:4443">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20308;1095:4444" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Refer and earn
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[10px] text-white top-[64.44px] w-[89.93px]" data-node-id="I1:20308;1095:4445" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Refer a friend to our platform and stand the chance of winning lots of goodies plus free delivery
                      </p>
                      <div className="absolute left-[8.5px] size-[29.741px] top-[16.29px]" data-node-id="I1:20308;1095:4446" data-name="carbon:two-person-lift">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[8.497px] items-start left-[16.99px] overflow-x-auto overflow-y-clip top-[198.27px] w-[242.173px]" data-node-id="I1:20308;1095:4450" data-name="ads">
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20308;1095:4451">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame50} />
                    </div>
                    <div className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[3.54px] text-[10px] text-white top-[12.04px] w-[49.568px]" data-node-id="I1:20308;1095:4452" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px] mb-0">Tech Meetup</p>
                      <p className="leading-[11.33px]">coming soon</p>
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[4.974px] left-[82.14px] text-[10px] text-white top-[36.82px] whitespace-nowrap" data-node-id="I1:20308;1095:4453" style={{ fontVariationSettings: '"wdth" 100' }}>
                      www.techmeetup
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20308;1095:4454">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame51} />
                    </div>
                    <div className="absolute bg-[#ed3a3a] content-stretch flex items-start left-[29.74px] opacity-70 p-[2.124px] rounded-[12px] top-[7.08px]" data-node-id="I1:20308;1095:4455">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] text-center w-[49.568px]" data-node-id="I1:20308;1095:4456" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Love Revolution
                      </p>
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20308;1095:4457">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame52} />
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20308;1095:4458">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame53} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[17.41px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:20308;1095:4459" style={{ fontVariationSettings: '"wdth" 100' }}>
                      The
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[94.93px] text-[#1f2430] text-[10px] text-center top-[18.41px] whitespace-nowrap" data-node-id="I1:20308;1095:4460" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Genius
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20308;1095:4461">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame54} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[56.82px] text-[#ed3a3a] text-[10px] text-center top-[16.29px] whitespace-nowrap" data-node-id="I1:20308;1095:4462" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Cooked Up
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[164.989px] items-center left-[17.7px] top-[181.98px]" data-node-id="I1:20308;1095:4463">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1095:4464" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Special for you
                  </p>
                  <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20308;1095:4465" data-name="vuesax/linear/arrow-square-right">
                    <div className="absolute contents inset-0" data-node-id="I1:20308;1095:4466" data-name="vuesax/linear/arrow-square-right">
                      <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20308;1095:4467" data-name="arrow-square-right">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight8} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#000d1d] bottom-[-0.36px] h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] w-[276.162px]" data-node-id="I1:20308;1095:4471" data-name="Component 23">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20308;1095:4471;101:4679">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20308;1095:4471;101:4680">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20308;1095:4471;101:4681" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20308;1095:4471;101:4682" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1095:4471;101:4690" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20308;1095:4471;101:4691">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20308;1095:4471;101:4692" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1095:4471;101:4699" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20308;1095:4471;101:4700">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20308;1095:4471;101:4701" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20308;1095:4471;101:4702" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1095:4471;101:4715" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20308;1095:4471;101:4716">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20308;1095:4471;101:4717" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20308;1095:4471;101:4718" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1095:4471;101:4724" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[10.62px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20308;1095:4471;101:4725" />
                </div>
                <div className="absolute bg-[#001b3b] h-[64.438px] left-[16.99px] overflow-clip rounded-[6px] top-[89.93px] w-[241.465px]" data-node-id="I1:20308;1095:4473">
                  <div className="absolute left-[-26.2px] size-[86.389px] top-[32.57px]" data-node-id="I1:20308;1095:4474">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[21.243px] left-[8.5px] text-[16px] text-white top-[17.7px] whitespace-nowrap" data-node-id="I1:20308;1095:4475" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Hello Ken
                  </p>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[8.5px] text-[10px] text-white top-[36.11px] whitespace-nowrap" data-node-id="I1:20308;1095:4476" style={{ fontVariationSettings: '"wdth" 100' }}>
                    We trust you are having a great time
                  </p>
                  <div className="absolute left-[182.69px] size-[86.389px] top-[-43.9px]" data-node-id="I1:20308;1095:4477">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                  </div>
                  <div className="absolute left-[212.43px] size-[16.995px] top-[24.08px]" data-node-id="I1:20308;1095:4478" data-name="vuesax/linear/notification">
                    <div className="absolute contents inset-0" data-node-id="I1:20308;1095:4479" data-name="vuesax/linear/notification">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearNotification} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#001b3b] content-stretch flex gap-[7.081px] items-start left-[16.99px] pl-[8.497px] pr-[172.779px] py-[6.373px] rounded-[6px] top-[48.86px]" data-node-id="I1:20308;1095:4485">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1095:4486" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Search services
                  </p>
                  <div className="-translate-y-1/2 absolute left-[225.89px] size-[8.497px] top-[calc(50%-0.37px)]" data-node-id="I1:20308;1095:4487" data-name="vuesax/linear/search-normal">
                    <div className="absolute contents inset-0" data-node-id="I1:20308;1095:4488" data-name="vuesax/linear/search-normal">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20308;1096:13207" data-name="Splash">
                <div className="absolute bg-white border-[#0a46a8] border-[0.708px] border-solid h-[597.644px] left-0 overflow-clip top-0 w-[276.162px]" data-node-id="I1:20308;1096:13208" data-name="Splash">
                  <div className="absolute bg-white h-[69.081px] left-[-0.71px] top-[-0.71px] w-[166.406px]" data-node-id="I1:20308;1096:13208;138:4880" />
                  <div className="absolute h-[54.918px] left-[61.61px] overflow-clip top-[270.5px] w-[152.243px]" data-node-id="I1:20308;1096:13208;138:4883" data-name="Frame">
                    <div className="absolute contents inset-0" data-node-id="I1:20308;1096:13208;138:4884" data-name="Group">
                      <div className="absolute inset-[0_0_0_32.58%]" data-node-id="I1:20308;1096:13208;138:4885" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup1} />
                      </div>
                      <div className="absolute inset-[0.22%_70.84%_6.47%_0]" data-node-id="I1:20308;1096:13208;138:4899" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup30} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20308;1096:21616" data-name="Onboarding 1">
                <div className="absolute content-stretch flex flex-col gap-[58.065px] items-center left-[16.99px] top-[357.59px]" data-node-id="I1:20308;1096:21618">
                  <div className="content-stretch flex flex-col gap-[30.449px] items-center relative shrink-0" data-node-id="I1:20308;1096:21619">
                    <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="I1:20308;1096:21620">
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20308;1096:21621">
                        <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[16.995px] relative shrink-0 text-[#0a46a8] text-[16px] text-center w-[203.227px]" data-node-id="I1:20308;1096:21622" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Quick Delivery At Your Doorstep
                        </p>
                      </div>
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20308;1096:21623">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#1f2430] text-[12px] text-center w-[191.897px]" data-node-id="I1:20308;1096:21624" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enjoy quick pick-up and delivery to your destination
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[5.948px] items-start relative shrink-0" data-node-id="I1:20308;1096:21625">
                      <div className="bg-[#0a46a8] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20308;1096:21626" />
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20308;1096:21627" />
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20308;1096:21628" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[163.573px] items-start relative shrink-0" data-node-id="I1:20308;1096:21629">
                    <div className="border-[#0a46a8] border-[0.708px] border-solid content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20308;1096:21630" data-name="Button 6">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1096:21630;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Skip
                      </p>
                    </div>
                    <div className="bg-[#0a46a8] content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20308;1096:21631" data-name="Button 5">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:20308;1096:21631;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Next
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-[16.29px] overflow-clip size-[245.006px] top-[78.6px]" data-node-id="I1:20308;1096:21632" data-name="In no time-pana 1">
                  <div className="absolute inset-[8.5%_12.37%_7%_7.62%]" data-node-id="I1:20308;1096:21633" data-name="freepik--background-complete--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikBackgroundCompleteInject2} />
                  </div>
                  <div className="absolute inset-[92.95%_6.15%_6.95%_5.75%]" data-node-id="I1:20308;1096:21696" data-name="freepik--Floor--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikFloorInject2} />
                  </div>
                  <div className="absolute inset-[17.32%_13.48%_22.94%_43.53%]" data-node-id="I1:20308;1096:21698" data-name="freepik--Device--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikDeviceInject2} />
                  </div>
                  <div className="absolute inset-[25.25%_22.39%_39.62%_39.18%]" data-node-id="I1:20308;1096:21718" data-name="freepik--character-2--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikCharacter2Inject2} />
                  </div>
                  <div className="absolute inset-[24.52%_57.18%_7%_7.25%]" data-node-id="I1:20308;1096:21769" data-name="freepik--character-1--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikCharacter1Inject2} />
                  </div>
                  <div className="absolute inset-[32.41%_65.89%_56.61%_24.6%]" data-node-id="I1:20308;1096:21837" data-name="freepik--speech-bubble--inject-2">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFreepikSpeechBubbleInject2} />
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20308;1096:36421" data-name="Onboarding 4">
                <div className="absolute content-stretch flex flex-col gap-[58.065px] items-center left-[16.99px] top-[361.84px]" data-node-id="I1:20308;1096:36423">
                  <div className="content-stretch flex flex-col gap-[34.697px] items-center relative shrink-0" data-node-id="I1:20308;1096:36424">
                    <div className="content-stretch flex flex-col gap-[8.497px] items-end relative shrink-0" data-node-id="I1:20308;1096:36425">
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20308;1096:36426">
                        <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[16.995px] relative shrink-0 text-[#0a46a8] text-[16px] text-center w-[203.227px]" data-node-id="I1:20308;1096:36427" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Flexible Payment
                        </p>
                      </div>
                      <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20308;1096:36428">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#1f2430] text-[12px] text-center w-[203.935px]" data-node-id="I1:20308;1096:36429" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Different modes of payment either before and after delivery without stress
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch flex gap-[5.948px] items-start relative shrink-0" data-node-id="I1:20308;1096:36430">
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20308;1096:36431" />
                      <div className="bg-[#0a46a8] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20308;1096:36432" />
                      <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20308;1096:36433" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[163.573px] items-start relative shrink-0" data-node-id="I1:20308;1096:36434">
                    <div className="border-[#0a46a8] border-[0.708px] border-solid content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20308;1096:36435" data-name="Button 6">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1096:36435;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Skip
                      </p>
                    </div>
                    <div className="bg-[#0a46a8] content-stretch flex items-start px-[12.875px] py-[6.645px] relative rounded-[6px] shrink-0" data-node-id="I1:20308;1096:36436" data-name="Button 5">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[6.645px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:20308;1096:36436;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Next
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute contents inset-[15.76%_-3.33%_46.81%_-5.38%]" data-node-id="I1:20308;1096:36437" data-name="documents/rafiki">
                  <div className="absolute inset-[15.76%_-3.33%_49.75%_-5.38%]" data-node-id="I1:20308;1096:36438" data-name="background-complete">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackgroundComplete} />
                  </div>
                  <div className="absolute inset-[18.31%_13.21%_57.39%_11.25%]" data-node-id="I1:20308;1096:36491" data-name="background-simple">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackgroundSimple} />
                  </div>
                  <div className="absolute inset-[50.92%_8.87%_46.81%_6.82%]" data-node-id="I1:20308;1096:36494" data-name="Shadow">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShadow} />
                  </div>
                  <div className="absolute contents inset-[23.92%_8.6%_48.09%_52.89%]" data-node-id="I1:20308;1096:36496" data-name="Character">
                    <div className="absolute inset-[26.48%_23.99%_69.83%_72.3%]" data-node-id="I1:20308;1096:36497" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector260} />
                    </div>
                    <div className="absolute inset-[29.23%_31.48%_68.49%_55.46%]" data-node-id="I1:20308;1096:36498" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector261} />
                    </div>
                    <div className="absolute inset-[28.74%_29.82%_69.13%_66.22%]" data-node-id="I1:20308;1096:36499" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector262} />
                    </div>
                    <div className="absolute inset-[28.74%_29.82%_69.13%_66.22%]" data-node-id="I1:20308;1096:36500" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector263} />
                    </div>
                    <div className="absolute inset-[28.17%_22.83%_66.44%_67.59%]" data-node-id="I1:20308;1096:36501" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector264} />
                    </div>
                    <div className="absolute inset-[28.17%_22.83%_66.44%_67.59%]" data-node-id="I1:20308;1096:36502" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector265} />
                    </div>
                    <div className="absolute inset-[25.9%_25.57%_72.84%_71.79%]" data-node-id="I1:20308;1096:36503" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector266} />
                    </div>
                    <div className="absolute inset-[25.9%_25.57%_72.84%_71.79%]" data-node-id="I1:20308;1096:36504" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector267} />
                    </div>
                    <div className="absolute inset-[49.27%_21.55%_48.87%_76.14%]" data-node-id="I1:20308;1096:36505" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector268} />
                    </div>
                    <div className="absolute inset-[47.15%_9.56%_51.03%_86.44%]" data-node-id="I1:20308;1096:36506" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector269} />
                    </div>
                    <div className="absolute inset-[49.27%_21.85%_49.67%_76.14%]" data-node-id="I1:20308;1096:36507" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector270} />
                    </div>
                    <div className="absolute inset-[47.15%_11.03%_51.85%_86.44%]" data-node-id="I1:20308;1096:36508" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector271} />
                    </div>
                    <div className="absolute inset-[33.12%_21.48%_49.92%_70.5%]" data-node-id="I1:20308;1096:36509" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector272} />
                    </div>
                    <div className="absolute inset-[33.12%_21.48%_49.92%_70.5%]" data-node-id="I1:20308;1096:36510" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector273} />
                    </div>
                    <div className="absolute inset-[35.32%_24.56%_59.83%_74.11%]" data-node-id="I1:20308;1096:36511" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector274} />
                    </div>
                    <div className="absolute inset-[32.95%_11.03%_51.94%_72.18%]" data-node-id="I1:20308;1096:36512" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector275} />
                    </div>
                    <div className="absolute inset-[32.95%_11.03%_51.94%_72.18%]" data-node-id="I1:20308;1096:36513" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector276} />
                    </div>
                    <div className="absolute inset-[25.01%_28.79%_72.25%_67.43%]" data-node-id="I1:20308;1096:36514" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector277} />
                    </div>
                    <div className="absolute inset-[29.49%_43.99%_69.54%_54.48%]" data-node-id="I1:20308;1096:36515" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector278} />
                    </div>
                    <div className="absolute inset-[29.32%_45.14%_69.78%_52.89%]" data-node-id="I1:20308;1096:36516" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector279} />
                    </div>
                    <div className="absolute inset-[48.18%_8.6%_49.85%_87.74%]" data-node-id="I1:20308;1096:36517" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector280} />
                    </div>
                    <div className="absolute inset-[51.02%_21%_48.09%_73.96%]" data-node-id="I1:20308;1096:36518" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector281} />
                    </div>
                    <div className="absolute inset-[29.76%_23.23%_67.86%_75.56%] mix-blend-multiply" data-node-id="I1:20308;1096:36519" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector282} />
                    </div>
                    <div className="absolute inset-[25.14%_25.14%_73.07%_70.68%]" data-node-id="I1:20308;1096:36520" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector283} />
                    </div>
                    <div className="absolute inset-[26.68%_26.55%_71.05%_70.19%]" data-node-id="I1:20308;1096:36521" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector284} />
                    </div>
                    <div className="absolute inset-[27.06%_28.04%_72.16%_70.9%]" data-node-id="I1:20308;1096:36522" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector285} />
                    </div>
                    <div className="absolute inset-[24.66%_27.26%_72.34%_67.91%]" data-node-id="I1:20308;1096:36523" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector286} />
                    </div>
                    <div className="absolute inset-[23.92%_25.93%_73.85%_69.35%]" data-node-id="I1:20308;1096:36524" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector287} />
                    </div>
                    <div className="absolute inset-[24.24%_27.82%_74.42%_67%]" data-node-id="I1:20308;1096:36525" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector288} />
                    </div>
                    <div className="absolute inset-[26.01%_26.89%_73.25%_71.98%]" data-node-id="I1:20308;1096:36526" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector289} />
                    </div>
                    <div className="absolute inset-[25.93%_29.84%_73.84%_69.83%]" data-node-id="I1:20308;1096:36527" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector290} />
                    </div>
                    <div className="absolute inset-[26.07%_31.36%_73.7%_68.31%]" data-node-id="I1:20308;1096:36528" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector291} />
                    </div>
                    <div className="absolute inset-[26.06%_31.53%_73.89%_68.12%]" data-node-id="I1:20308;1096:36529" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector292} />
                    </div>
                    <div className="absolute inset-[26.24%_30.74%_73.29%_68.77%]" data-node-id="I1:20308;1096:36530" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector293} />
                    </div>
                    <div className="absolute inset-[26.56%_29.31%_73.12%_69.79%]" data-node-id="I1:20308;1096:36531" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector294} />
                    </div>
                    <div className="absolute inset-[25.6%_29.42%_74.23%_69.78%]" data-node-id="I1:20308;1096:36532" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector295} />
                    </div>
                    <div className="absolute inset-[25.63%_31.64%_74.09%_67.71%]" data-node-id="I1:20308;1096:36533" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector296} />
                    </div>
                    <div className="absolute inset-[48.91%_11.38%_50.81%_87.82%]" data-node-id="I1:20308;1096:36534" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector297} />
                    </div>
                    <div className="absolute inset-[48.76%_11.37%_51.04%_87.81%]" data-node-id="I1:20308;1096:36535" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector298} />
                    </div>
                    <div className="absolute inset-[50.96%_23.41%_48.84%_75.52%]" data-node-id="I1:20308;1096:36536" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector299} />
                    </div>
                    <div className="absolute inset-[50.77%_23.41%_48.87%_75.92%]" data-node-id="I1:20308;1096:36537" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector300} />
                    </div>
                    <div className="absolute inset-[25.92%_30.01%_74.03%_69.64%]" data-node-id="I1:20308;1096:36538" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector301} />
                    </div>
                    <div className="absolute inset-[28.18%_24.86%_70.34%_68.85%]" data-node-id="I1:20308;1096:36539" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector302} />
                    </div>
                    <div className="absolute inset-[32.74%_22.38%_66.29%_70.11%]" data-node-id="I1:20308;1096:36540" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector303} />
                    </div>
                    <div className="absolute inset-[32.79%_23.34%_66.8%_76.1%]" data-node-id="I1:20308;1096:36541" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector304} />
                    </div>
                    <div className="absolute inset-[34.14%_27.39%_65.18%_70.84%]" data-node-id="I1:20308;1096:36542" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector305} />
                    </div>
                    <div className="absolute inset-[34.14%_28.94%_65.24%_69.16%]" data-node-id="I1:20308;1096:36543" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector306} />
                    </div>
                    <div className="absolute inset-[33.28%_28.81%_66.31%_70.63%]" data-node-id="I1:20308;1096:36544" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector307} />
                    </div>
                    <div className="absolute inset-[33.03%_26.08%_66.56%_73.36%]" data-node-id="I1:20308;1096:36545" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector308} />
                    </div>
                    <div className="absolute inset-[27.86%_26.78%_71.66%_70.98%]" data-node-id="I1:20308;1096:36546" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector309} />
                    </div>
                    <div className="absolute inset-[27.7%_26.72%_72%_72.55%]" data-node-id="I1:20308;1096:36547" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector310} />
                    </div>
                    <div className="absolute inset-[27.81%_26.37%_71.87%_72.93%]" data-node-id="I1:20308;1096:36548" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector311} />
                    </div>
                    <div className="absolute inset-[27.42%_26.02%_72.07%_73.05%]" data-node-id="I1:20308;1096:36549" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector312} />
                    </div>
                    <div className="absolute inset-[27.27%_26.49%_72.11%_72.89%]" data-node-id="I1:20308;1096:36550" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector313} />
                    </div>
                    <div className="absolute inset-[33.41%_11.83%_52.49%_77.19%]" data-node-id="I1:20308;1096:36551" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector314} />
                    </div>
                    <div className="absolute inset-[33.41%_11.83%_52.49%_77.19%]" data-node-id="I1:20308;1096:36552" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector315} />
                    </div>
                    <div className="absolute inset-[49.36%_21.04%_49.87%_75.42%]" data-node-id="I1:20308;1096:36553" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector316} />
                    </div>
                    <div className="absolute inset-[46.96%_10.86%_51.88%_85.87%]" data-node-id="I1:20308;1096:36554" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector317} />
                    </div>
                    <div className="absolute inset-[29.23%_21.99%_65.22%_71.89%]" data-node-id="I1:20308;1096:36555" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector318} />
                    </div>
                    <div className="absolute inset-[28.17%_21.89%_69.76%_74.96%]" data-node-id="I1:20308;1096:36556" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector319} />
                    </div>
                    <div className="absolute inset-[28.17%_21.89%_69.76%_74.96%]" data-node-id="I1:20308;1096:36557" data-name="Vector">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector320} />
                    </div>
                  </div>
                  <div className="absolute inset-[20.99%_19%_48.09%_10.16%]" data-node-id="I1:20308;1096:36558" data-name="Documents">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDocuments1} />
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20308;1096:56539" data-name="Onboarding 3">
                <div className="absolute content-stretch flex flex-col gap-[34.697px] items-center left-[28.23px] top-[361.84px]" data-node-id="I1:20308;1096:56541">
                  <div className="content-stretch flex flex-col gap-[8.497px] items-start relative shrink-0" data-node-id="I1:20308;1096:56542">
                    <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20308;1096:56543">
                      <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[16.995px] relative shrink-0 text-[#0a46a8] text-[16px] text-center w-[203.227px]" data-node-id="I1:20308;1096:56544" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Real-time Tracking
                      </p>
                    </div>
                    <div className="content-stretch flex items-start p-[3.541px] relative shrink-0" data-node-id="I1:20308;1096:56545">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#1f2430] text-[12px] text-center w-[213.141px]" data-node-id="I1:20308;1096:56546" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track your packages/items from the comfort of your home till final destination
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.948px] items-start relative shrink-0" data-node-id="I1:20308;1096:56547">
                    <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20308;1096:56548" />
                    <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20308;1096:56549" />
                    <div className="bg-[#0a46a8] relative rounded-[6px] shrink-0 size-[5.948px]" data-node-id="I1:20308;1096:56550" />
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[514.79px]" data-node-id="I1:20308;1096:56551">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20308;1096:56552" data-name="signup">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20308;1096:56553" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Sign Up</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20308;1096:56554" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1096:56555" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Already have an account?
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:56556">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1096:56557" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign in
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute contents inset-[17.77%_-2.55%_46.92%_0]" data-node-id="I1:20308;1096:56558" data-name="startup-life/rafiki">
                  <div className="absolute inset-[17.77%_-2.55%_49.39%_0]" data-node-id="I1:20308;1096:56559" data-name="background-complete">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackgroundComplete1} />
                  </div>
                  <div className="absolute inset-[26.59%_22.03%_52.37%_12.92%]" data-node-id="I1:20308;1096:56578" data-name="background-simple">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBackgroundSimple1} />
                  </div>
                  <div className="absolute inset-[50.93%_8.96%_46.92%_11.51%]" data-node-id="I1:20308;1096:56581" data-name="Shadow">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShadow1} />
                  </div>
                  <div className="absolute inset-[42.01%_22.71%_50.68%_21.35%]" data-node-id="I1:20308;1096:56583" data-name="Rocket">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRocket} />
                  </div>
                  <div className="absolute inset-[19.72%_42.23%_57.03%_42.28%]" data-node-id="I1:20308;1096:56594" data-name="Character">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCharacter1} />
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20308;1096:79460" data-name="Sign up">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[57.36px]" data-node-id="I1:20308;1096:79462" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:79463">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:79464" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Create an account
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:79465">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:79466" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Complete the sign up process to get started
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] items-start left-[16.99px] top-[116.84px]" data-node-id="I1:20308;1096:79467" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20308;1096:79468">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:79469">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:79470" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Full Name
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[179.151px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20308;1096:79471">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] text-center whitespace-pre" data-node-id="I1:20308;1096:79472" style={{ fontVariationSettings: '"wdth" 100' }}>{`Abecd   fsgh`}</p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20308;1096:79473">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:79474">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:79475" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Phone Number
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[167.114px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20308;1096:79476">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:79477" style={{ fontVariationSettings: '"wdth" 100' }}>
                        000000000000
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20308;1096:79478">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:79479">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:79480" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[134.541px] py-[9.914px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20308;1096:79481">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:79482" style={{ fontVariationSettings: '"wdth" 100' }}>
                        ***********@mail.com
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20308;1096:79483">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:79484">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:79485" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex gap-[7.081px] items-start pl-[7.081px] pr-[190.481px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20308;1096:79486">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:79487" style={{ fontVariationSettings: '"wdth" 100' }}>
                        **********
                      </p>
                      <div className="absolute left-[215.27px] size-[9.914px] top-[9.21px]" data-node-id="I1:20308;1096:79488" data-name="vuesax/linear/eye-slash">
                        <div className="absolute contents inset-0" data-node-id="I1:20308;1096:79489" data-name="vuesax/linear/eye-slash">
                          <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20308;1096:79490" data-name="eye-slash">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash5} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[7.789px] items-start left-[16.99px] top-[366.09px]" data-node-id="I1:20308;1096:79498" data-name="terms and condition">
                  <div className="border-[#006cec] border-[0.708px] border-solid relative rounded-[6px] shrink-0 size-[9.914px]" data-node-id="I1:20308;1096:79499" data-name="Checkbox" />
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:79500">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal h-[19.827px] leading-[0] relative shrink-0 text-[10px] text-black text-center w-[191.897px]" data-node-id="I1:20308;1096:79501" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <span className="leading-[11.33px] text-[#717784]">By ticking this box, you agree to our</span>
                      <span className="leading-[11.33px]">{` `}</span>
                      <span className="leading-[11.33px] text-[#ebbc2e]">Terms and conditions and private policy</span>
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[431.24px]" data-node-id="I1:20308;1096:79502">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20308;1096:79503" data-name="signup">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="I1:20308;1096:79504" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Sign Up</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20308;1096:79505" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1096:79506" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Already have an account?
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:79507">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1096:79508" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign in
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[calc(25%+34.66px)] top-[502.05px]" data-node-id="I1:20308;1096:79509" data-name="Facebook google, apple">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:79510">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:79511" style={{ fontVariationSettings: '"wdth" 100' }}>
                      or sign in using
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8.497px] items-start relative shrink-0" data-node-id="I1:20308;1096:79512" data-name="Facebook google, apple">
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20308;1096:79513" data-name="akar-icons:facebook-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsFacebookFill} />
                    </div>
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20308;1096:79515" data-name="akar-icons:google-contained-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsGoogleContainedFill} />
                    </div>
                    <div className="bg-[#ec8000] overflow-clip relative rounded-[12px] shrink-0 size-[11.33px]" data-node-id="I1:20308;1096:79517">
                      <div className="absolute left-[0.71px] size-[8.497px] top-[0.71px]" data-node-id="I1:20308;1096:79518" data-name="ant-design:apple-filled">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAntDesignAppleFilled} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20308;1096:104439" data-name="Sign up">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[57.36px]" data-node-id="I1:20308;1096:104441" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:104442">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:104443" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Create an account
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:104444">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:104445" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Complete the sign up process to get started
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] items-start left-[16.99px] top-[116.84px]" data-node-id="I1:20308;1096:104446" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20308;1096:104447">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:104448">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:104449" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Full Name
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[179.151px] py-[9.914px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20308;1096:104450">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:104451" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Ken Nwaeze
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20308;1096:104452">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:104453">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:104454" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Phone Number
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[167.114px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20308;1096:104455">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:104456" style={{ fontVariationSettings: '"wdth" 100' }}>
                        070764480655
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20308;1096:104457">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:104458">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:104459" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20308;1096:104460">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:104461" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20308;1096:104462">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:104463">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:104464" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex gap-[7.081px] items-start pl-[7.081px] pr-[190.481px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20308;1096:104465">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:104466" style={{ fontVariationSettings: '"wdth" 100' }}>
                        **********
                      </p>
                      <div className="absolute left-[215.27px] size-[9.914px] top-[9.21px]" data-node-id="I1:20308;1096:104467" data-name="vuesax/linear/eye-slash">
                        <div className="absolute contents inset-0" data-node-id="I1:20308;1096:104468" data-name="vuesax/linear/eye-slash">
                          <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20308;1096:104469" data-name="eye-slash">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash5} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[7.789px] items-start left-[16.99px] top-[366.09px]" data-node-id="I1:20308;1096:104477" data-name="terms and condition">
                  <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20308;1096:104478" data-name="Checkbox">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheckbox} />
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:104479">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal h-[19.827px] leading-[0] relative shrink-0 text-[10px] text-black text-center w-[191.897px]" data-node-id="I1:20308;1096:104480" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <span className="leading-[11.33px] text-[#717784]">By ticking this box, you agree to our</span>
                      <span className="leading-[11.33px]">{` `}</span>
                      <span className="leading-[11.33px] text-[#ebbc2e]">Terms and conditions and private policy</span>
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[calc(25%+34.66px)] top-[502.05px]" data-node-id="I1:20308;1096:104481" data-name="Facebook google, apple">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:104482">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20308;1096:104483" style={{ fontVariationSettings: '"wdth" 100' }}>
                      or sign in using
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8.497px] items-start relative shrink-0" data-node-id="I1:20308;1096:104484" data-name="Facebook google, apple">
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20308;1096:104485" data-name="akar-icons:facebook-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsFacebookFill} />
                    </div>
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20308;1096:104487" data-name="akar-icons:google-contained-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsGoogleContainedFill} />
                    </div>
                    <div className="bg-[#ec8000] overflow-clip relative rounded-[12px] shrink-0 size-[11.33px]" data-node-id="I1:20308;1096:104489">
                      <div className="absolute left-[0.71px] size-[8.497px] top-[0.71px]" data-node-id="I1:20308;1096:104490" data-name="ant-design:apple-filled">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAntDesignAppleFilled} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[431.24px]" data-node-id="I1:20308;1096:104492">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20308;1096:104493" data-name="signup">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="I1:20308;1096:104494" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Sign Up</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20308;1096:104495" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1096:104496" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Already have an account?
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20308;1096:104497">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20308;1096:104498" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign in
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20309">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20310" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20311" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20312" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20314">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20315" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20315;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20315;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-2.12px] w-[276.162px]" data-node-id="I1:20315;1096:131559" data-name="Log in">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20315;1096:131561" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20315;1096:131562">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20315;1096:131563" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Welcome Back
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20315;1096:131564">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20315;1096:131565" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Fill in your email and password to continue
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20315;1096:131566" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20315;1096:131567">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20315;1096:131568">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20315;1096:131569" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20315;1096:131570">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20315;1096:131571" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20315;1096:131572">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20315;1096:131573">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20315;1096:131574" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex gap-[7.081px] items-start pl-[7.081px] pr-[190.481px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20315;1096:131575">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20315;1096:131576" style={{ fontVariationSettings: '"wdth" 100' }}>
                        **********
                      </p>
                      <div className="absolute left-[215.27px] size-[9.914px] top-[9.21px]" data-node-id="I1:20315;1096:131577" data-name="vuesax/linear/eye-slash">
                        <div className="absolute contents inset-0" data-node-id="I1:20315;1096:131578" data-name="vuesax/linear/eye-slash">
                          <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20315;1096:131579" data-name="eye-slash">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash5} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[calc(25%+34.66px)] top-[502.05px]" data-node-id="I1:20315;1096:131587" data-name="Facebook google, apple">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20315;1096:131588">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20315;1096:131589" style={{ fontVariationSettings: '"wdth" 100' }}>
                      or log in using
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8.497px] items-start relative shrink-0" data-node-id="I1:20315;1096:131590" data-name="Facebook google, apple">
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20315;1096:131591" data-name="akar-icons:facebook-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsFacebookFill} />
                    </div>
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20315;1096:131593" data-name="akar-icons:google-contained-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsGoogleContainedFill} />
                    </div>
                    <div className="bg-[#ec8000] overflow-clip relative rounded-[12px] shrink-0 size-[11.33px]" data-node-id="I1:20315;1096:131595">
                      <div className="absolute left-[0.71px] size-[8.497px] top-[0.71px]" data-node-id="I1:20315;1096:131596" data-name="ant-design:apple-filled">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAntDesignAppleFilled} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[431.24px]" data-node-id="I1:20315;1096:131598">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20315;1096:131599" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20315;1096:131600" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Log in</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20315;1096:131601" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20315;1096:131602" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Already have an account?
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20315;1096:131603">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20315;1096:131604" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign Up
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[80.016px] items-start left-[16.99px] top-[300.24px]" data-node-id="I1:20315;1096:131605">
                  <div className="content-stretch flex gap-[2.832px] items-center relative shrink-0" data-node-id="I1:20315;1096:131606">
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid relative rounded-[6px] shrink-0 size-[9.914px]" data-node-id="I1:20315;1096:131607" data-name="Checkbox" />
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20315;1096:131608" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Remember password
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20315;1096:131609" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Forgot Password?
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20316">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20317" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20318" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20319" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20321">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20322" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20322;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20322;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-2.12px] w-[276.162px]" data-node-id="I1:20322;1096:131559" data-name="Log in">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20322;1096:131561" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20322;1096:131562">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:131563" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Welcome Back
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20322;1096:131564">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:131565" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Fill in your email and password to continue
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20322;1096:131566" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20322;1096:131567">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20322;1096:131568">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:131569" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20322;1096:131570">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:131571" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20322;1096:131572">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20322;1096:131573">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:131574" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex gap-[7.081px] items-start pl-[7.081px] pr-[190.481px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20322;1096:131575">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:131576" style={{ fontVariationSettings: '"wdth" 100' }}>
                        **********
                      </p>
                      <div className="absolute left-[215.27px] size-[9.914px] top-[9.21px]" data-node-id="I1:20322;1096:131577" data-name="vuesax/linear/eye-slash">
                        <div className="absolute contents inset-0" data-node-id="I1:20322;1096:131578" data-name="vuesax/linear/eye-slash">
                          <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20322;1096:131579" data-name="eye-slash">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash5} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[calc(25%+34.66px)] top-[502.05px]" data-node-id="I1:20322;1096:131587" data-name="Facebook google, apple">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20322;1096:131588">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:131589" style={{ fontVariationSettings: '"wdth" 100' }}>
                      or log in using
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8.497px] items-start relative shrink-0" data-node-id="I1:20322;1096:131590" data-name="Facebook google, apple">
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20322;1096:131591" data-name="akar-icons:facebook-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsFacebookFill} />
                    </div>
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20322;1096:131593" data-name="akar-icons:google-contained-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsGoogleContainedFill} />
                    </div>
                    <div className="bg-[#ec8000] overflow-clip relative rounded-[12px] shrink-0 size-[11.33px]" data-node-id="I1:20322;1096:131595">
                      <div className="absolute left-[0.71px] size-[8.497px] top-[0.71px]" data-node-id="I1:20322;1096:131596" data-name="ant-design:apple-filled">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAntDesignAppleFilled} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[431.24px]" data-node-id="I1:20322;1096:131598">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20322;1096:131599" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20322;1096:131600" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Log in</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20322;1096:131601" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20322;1096:131602" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Already have an account?
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20322;1096:131603">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20322;1096:131604" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign Up
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[80.016px] items-start left-[16.99px] top-[300.24px]" data-node-id="I1:20322;1096:131605">
                  <div className="content-stretch flex gap-[2.832px] items-center relative shrink-0" data-node-id="I1:20322;1096:131606">
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid relative rounded-[6px] shrink-0 size-[9.914px]" data-node-id="I1:20322;1096:131607" data-name="Checkbox" />
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:131608" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Remember password
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:131609" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Forgot Password?
                  </p>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20322;1096:198973" data-name="Forgot password">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20322;1096:198975" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20322;1096:198976">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:198977" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Forgot Password
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20322;1096:198978">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:198979" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter your email address
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20322;1096:198980" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20322;1096:198981">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20322;1096:198982">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:198983" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20322;1096:198984">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20322;1096:198985" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[275.45px]" data-node-id="I1:20322;1096:198986">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20322;1096:198987" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20322;1096:198988" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Send OTP</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20322;1096:198989" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20322;1096:198990" style={{ fontVariationSettings: '"wdth" 100' }}>{`Remember password? Back to `}</p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20322;1096:198991">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20322;1096:198992" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign in
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20323">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20324" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20325" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20326" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20328">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20329" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20329;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20329;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-2.12px] w-[276.162px]" data-node-id="I1:20329;1096:131559" data-name="Log in">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20329;1096:131561" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:131562">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:131563" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Welcome Back
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:131564">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:131565" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Fill in your email and password to continue
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20329;1096:131566" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20329;1096:131567">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:131568">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:131569" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20329;1096:131570">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:131571" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20329;1096:131572">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:131573">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:131574" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex gap-[7.081px] items-start pl-[7.081px] pr-[190.481px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20329;1096:131575">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:131576" style={{ fontVariationSettings: '"wdth" 100' }}>
                        **********
                      </p>
                      <div className="absolute left-[215.27px] size-[9.914px] top-[9.21px]" data-node-id="I1:20329;1096:131577" data-name="vuesax/linear/eye-slash">
                        <div className="absolute contents inset-0" data-node-id="I1:20329;1096:131578" data-name="vuesax/linear/eye-slash">
                          <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20329;1096:131579" data-name="eye-slash">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash5} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[calc(25%+34.66px)] top-[502.05px]" data-node-id="I1:20329;1096:131587" data-name="Facebook google, apple">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:131588">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:131589" style={{ fontVariationSettings: '"wdth" 100' }}>
                      or log in using
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8.497px] items-start relative shrink-0" data-node-id="I1:20329;1096:131590" data-name="Facebook google, apple">
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20329;1096:131591" data-name="akar-icons:facebook-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsFacebookFill} />
                    </div>
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20329;1096:131593" data-name="akar-icons:google-contained-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsGoogleContainedFill} />
                    </div>
                    <div className="bg-[#ec8000] overflow-clip relative rounded-[12px] shrink-0 size-[11.33px]" data-node-id="I1:20329;1096:131595">
                      <div className="absolute left-[0.71px] size-[8.497px] top-[0.71px]" data-node-id="I1:20329;1096:131596" data-name="ant-design:apple-filled">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAntDesignAppleFilled} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[431.24px]" data-node-id="I1:20329;1096:131598">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20329;1096:131599" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20329;1096:131600" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Log in</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20329;1096:131601" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20329;1096:131602" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Already have an account?
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:131603">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20329;1096:131604" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign Up
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[80.016px] items-start left-[16.99px] top-[300.24px]" data-node-id="I1:20329;1096:131605">
                  <div className="content-stretch flex gap-[2.832px] items-center relative shrink-0" data-node-id="I1:20329;1096:131606">
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid relative rounded-[6px] shrink-0 size-[9.914px]" data-node-id="I1:20329;1096:131607" data-name="Checkbox" />
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:131608" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Remember password
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:131609" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Forgot Password?
                  </p>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20329;1096:198973" data-name="Forgot password">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20329;1096:198975" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:198976">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:198977" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Forgot Password
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:198978">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:198979" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter your email address
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20329;1096:198980" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20329;1096:198981">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:198982">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:198983" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20329;1096:198984">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:198985" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[275.45px]" data-node-id="I1:20329;1096:198986">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20329;1096:198987" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20329;1096:198988" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Send OTP</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20329;1096:198989" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20329;1096:198990" style={{ fontVariationSettings: '"wdth" 100' }}>{`Remember password? Back to `}</p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:198991">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20329;1096:198992" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign in
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20329;1096:202177" data-name="OTP Verification">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[85.68px]" data-node-id="I1:20329;1096:202179" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:202180">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:202181" style={{ fontVariationSettings: '"wdth" 100' }}>
                      OTP Verification
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:202182">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20329;1096:202183" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter the 6 digit numbers sent to your email
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[275.45px]" data-node-id="I1:20329;1096:202184">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20329;1096:202185" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20329;1096:202186" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Set New Password</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20329;1096:202187" data-name="Sign in">
                    <div className="h-[11.33px] relative shrink-0 w-[30.449px]" data-node-id="I1:20329;1096:202188" />
                  </div>
                </div>
                <div className="[word-break:break-word] absolute content-stretch flex font-['Roboto'] font-normal items-start leading-[11.33px] left-[calc(25%-3.58px)] text-[10px] top-[204.64px] whitespace-nowrap" data-node-id="I1:20329;1096:202189">
                  <p className="relative shrink-0 text-[#717784]" data-node-id="I1:20329;1096:202190" style={{ fontVariationSettings: '"wdth" 100' }}>{`If you didn’t receive code, `}</p>
                  <p className="relative shrink-0 text-[#0a46a8]" data-node-id="I1:20329;1096:202191" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Resend
                  </p>
                </div>
                <div className="absolute content-stretch flex gap-[21.243px] items-start left-[16.99px] top-[173.49px]" data-node-id="I1:20329;1096:202192">
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20329;1096:202193">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20329;1096:202194" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20329;1096:202195">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20329;1096:202196" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20329;1096:202197">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20329;1096:202198" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20329;1096:202199">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20329;1096:202200" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20329;1096:202201">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20329;1096:202202" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20329;1096:202203">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20329;1096:202204" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20330">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20331" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20332" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20333" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20335">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20336" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20336;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20336;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-2.12px] w-[276.162px]" data-node-id="I1:20336;1096:131559" data-name="Log in">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20336;1096:131561" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:131562">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:131563" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Welcome Back
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:131564">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:131565" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Fill in your email and password to continue
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20336;1096:131566" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20336;1096:131567">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:131568">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:131569" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20336;1096:131570">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:131571" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20336;1096:131572">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:131573">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:131574" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex gap-[7.081px] items-start pl-[7.081px] pr-[190.481px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20336;1096:131575">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:131576" style={{ fontVariationSettings: '"wdth" 100' }}>
                        **********
                      </p>
                      <div className="absolute left-[215.27px] size-[9.914px] top-[9.21px]" data-node-id="I1:20336;1096:131577" data-name="vuesax/linear/eye-slash">
                        <div className="absolute contents inset-0" data-node-id="I1:20336;1096:131578" data-name="vuesax/linear/eye-slash">
                          <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20336;1096:131579" data-name="eye-slash">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash5} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[calc(25%+34.66px)] top-[502.05px]" data-node-id="I1:20336;1096:131587" data-name="Facebook google, apple">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:131588">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:131589" style={{ fontVariationSettings: '"wdth" 100' }}>
                      or log in using
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8.497px] items-start relative shrink-0" data-node-id="I1:20336;1096:131590" data-name="Facebook google, apple">
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20336;1096:131591" data-name="akar-icons:facebook-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsFacebookFill} />
                    </div>
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20336;1096:131593" data-name="akar-icons:google-contained-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsGoogleContainedFill} />
                    </div>
                    <div className="bg-[#ec8000] overflow-clip relative rounded-[12px] shrink-0 size-[11.33px]" data-node-id="I1:20336;1096:131595">
                      <div className="absolute left-[0.71px] size-[8.497px] top-[0.71px]" data-node-id="I1:20336;1096:131596" data-name="ant-design:apple-filled">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAntDesignAppleFilled} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[431.24px]" data-node-id="I1:20336;1096:131598">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20336;1096:131599" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20336;1096:131600" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Log in</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20336;1096:131601" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20336;1096:131602" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Already have an account?
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:131603">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20336;1096:131604" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign Up
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[80.016px] items-start left-[16.99px] top-[300.24px]" data-node-id="I1:20336;1096:131605">
                  <div className="content-stretch flex gap-[2.832px] items-center relative shrink-0" data-node-id="I1:20336;1096:131606">
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid relative rounded-[6px] shrink-0 size-[9.914px]" data-node-id="I1:20336;1096:131607" data-name="Checkbox" />
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:131608" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Remember password
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:131609" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Forgot Password?
                  </p>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20336;1096:198973" data-name="Forgot password">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20336;1096:198975" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:198976">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:198977" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Forgot Password
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:198978">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:198979" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter your email address
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20336;1096:198980" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20336;1096:198981">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:198982">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:198983" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20336;1096:198984">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:198985" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[275.45px]" data-node-id="I1:20336;1096:198986">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20336;1096:198987" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20336;1096:198988" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Send OTP</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20336;1096:198989" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20336;1096:198990" style={{ fontVariationSettings: '"wdth" 100' }}>{`Remember password? Back to `}</p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:198991">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20336;1096:198992" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign in
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20336;1096:202177" data-name="OTP Verification">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[85.68px]" data-node-id="I1:20336;1096:202179" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:202180">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:202181" style={{ fontVariationSettings: '"wdth" 100' }}>
                      OTP Verification
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:202182">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:202183" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter the 6 digit numbers sent to your email
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[275.45px]" data-node-id="I1:20336;1096:202184">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20336;1096:202185" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20336;1096:202186" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Set New Password</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:202187" data-name="Sign in">
                    <div className="h-[11.33px] relative shrink-0 w-[30.449px]" data-node-id="I1:20336;1096:202188" />
                  </div>
                </div>
                <div className="[word-break:break-word] absolute content-stretch flex font-['Roboto'] font-normal items-start leading-[11.33px] left-[calc(25%-3.58px)] text-[10px] top-[204.64px] whitespace-nowrap" data-node-id="I1:20336;1096:202189">
                  <p className="relative shrink-0 text-[#717784]" data-node-id="I1:20336;1096:202190" style={{ fontVariationSettings: '"wdth" 100' }}>{`If you didn’t receive code, `}</p>
                  <p className="relative shrink-0 text-[#0a46a8]" data-node-id="I1:20336;1096:202191" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Resend
                  </p>
                </div>
                <div className="absolute content-stretch flex gap-[21.243px] items-start left-[16.99px] top-[173.49px]" data-node-id="I1:20336;1096:202192">
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20336;1096:202193">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20336;1096:202194" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20336;1096:202195">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20336;1096:202196" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20336;1096:202197">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20336;1096:202198" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20336;1096:202199">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20336;1096:202200" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20336;1096:202201">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20336;1096:202202" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20336;1096:202203">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20336;1096:202204" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20336;1096:206769" data-name="New Password">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20336;1096:206771" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:206772">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:206773" style={{ fontVariationSettings: '"wdth" 100' }}>
                      New Password
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:206774">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:206775" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter new password
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20336;1096:206776" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20336;1096:206777">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:206778">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:206779" style={{ fontVariationSettings: '"wdth" 100' }}>
                        New Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[198.979px] py-[9.914px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20336;1096:206780">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:206781" style={{ fontVariationSettings: '"wdth" 100' }}>
                        ********
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[247.13px]" data-node-id="I1:20336;1096:206782" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20336;1096:206783">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:206784">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:206785" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Confirm Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[198.27px] py-[9.914px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20336;1096:206786">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20336;1096:206787" style={{ fontVariationSettings: '"wdth" 100' }}>
                        ********
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[361.14px]" data-node-id="I1:20336;1096:206788">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20336;1096:206789" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20336;1096:206790" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Log in</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20336;1096:206791" data-name="Sign in">
                    <div className="h-[11.33px] relative shrink-0 w-[30.449px]" data-node-id="I1:20336;1096:206792" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
        </div>
      </div>

      {/* Navigation Screens */}
      <div className="flex flex-col gap-8 items-start w-full pt-4" data-node-id="1:20337">
        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#1f2430]/10" data-node-id="1:20338">
          <div className="flex items-center gap-3">
            <span className="font-mono-meta text-xs font-medium text-[#0a46a8] bg-[#0a46a8]/10 px-2 py-0.5 rounded">03</span>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1f2430]" data-node-id="1:20339">
              Navigation Screens
            </h3>
          </div>
          <span className="text-sm text-[#717784]">Home dashboard, wallet, tracking &amp; profile</span>
        </div>
        <div data-gsap="hifi-grid" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-y-[24px] gap-x-[8px] place-items-center w-full max-w-[1600px]">
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20342">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20343" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20344" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20345" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20347">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20348" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20348;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20348;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-2.12px] w-[276.162px]" data-node-id="I1:20348;1096:131559" data-name="Log in">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20348;1096:131561" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:131562">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:131563" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Welcome Back
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:131564">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:131565" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Fill in your email and password to continue
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20348;1096:131566" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20348;1096:131567">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:131568">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:131569" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20348;1096:131570">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:131571" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20348;1096:131572">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:131573">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:131574" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex gap-[7.081px] items-start pl-[7.081px] pr-[190.481px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20348;1096:131575">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:131576" style={{ fontVariationSettings: '"wdth" 100' }}>
                        **********
                      </p>
                      <div className="absolute left-[215.27px] size-[9.914px] top-[9.21px]" data-node-id="I1:20348;1096:131577" data-name="vuesax/linear/eye-slash">
                        <div className="absolute contents inset-0" data-node-id="I1:20348;1096:131578" data-name="vuesax/linear/eye-slash">
                          <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20348;1096:131579" data-name="eye-slash">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash5} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[calc(25%+34.66px)] top-[502.05px]" data-node-id="I1:20348;1096:131587" data-name="Facebook google, apple">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:131588">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:131589" style={{ fontVariationSettings: '"wdth" 100' }}>
                      or log in using
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8.497px] items-start relative shrink-0" data-node-id="I1:20348;1096:131590" data-name="Facebook google, apple">
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20348;1096:131591" data-name="akar-icons:facebook-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsFacebookFill} />
                    </div>
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20348;1096:131593" data-name="akar-icons:google-contained-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsGoogleContainedFill} />
                    </div>
                    <div className="bg-[#ec8000] overflow-clip relative rounded-[12px] shrink-0 size-[11.33px]" data-node-id="I1:20348;1096:131595">
                      <div className="absolute left-[0.71px] size-[8.497px] top-[0.71px]" data-node-id="I1:20348;1096:131596" data-name="ant-design:apple-filled">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAntDesignAppleFilled} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[431.24px]" data-node-id="I1:20348;1096:131598">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20348;1096:131599" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20348;1096:131600" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Log in</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20348;1096:131601" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20348;1096:131602" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Already have an account?
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:131603">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20348;1096:131604" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign Up
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[80.016px] items-start left-[16.99px] top-[300.24px]" data-node-id="I1:20348;1096:131605">
                  <div className="content-stretch flex gap-[2.832px] items-center relative shrink-0" data-node-id="I1:20348;1096:131606">
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid relative rounded-[6px] shrink-0 size-[9.914px]" data-node-id="I1:20348;1096:131607" data-name="Checkbox" />
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:131608" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Remember password
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:131609" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Forgot Password?
                  </p>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20348;1096:198973" data-name="Forgot password">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20348;1096:198975" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:198976">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:198977" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Forgot Password
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:198978">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:198979" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter your email address
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20348;1096:198980" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20348;1096:198981">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:198982">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:198983" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20348;1096:198984">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:198985" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[275.45px]" data-node-id="I1:20348;1096:198986">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20348;1096:198987" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20348;1096:198988" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Send OTP</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20348;1096:198989" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20348;1096:198990" style={{ fontVariationSettings: '"wdth" 100' }}>{`Remember password? Back to `}</p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:198991">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20348;1096:198992" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign in
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20348;1096:202177" data-name="OTP Verification">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[85.68px]" data-node-id="I1:20348;1096:202179" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:202180">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:202181" style={{ fontVariationSettings: '"wdth" 100' }}>
                      OTP Verification
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:202182">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:202183" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter the 6 digit numbers sent to your email
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[275.45px]" data-node-id="I1:20348;1096:202184">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20348;1096:202185" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20348;1096:202186" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Set New Password</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:202187" data-name="Sign in">
                    <div className="h-[11.33px] relative shrink-0 w-[30.449px]" data-node-id="I1:20348;1096:202188" />
                  </div>
                </div>
                <div className="[word-break:break-word] absolute content-stretch flex font-['Roboto'] font-normal items-start leading-[11.33px] left-[calc(25%-3.58px)] text-[10px] top-[204.64px] whitespace-nowrap" data-node-id="I1:20348;1096:202189">
                  <p className="relative shrink-0 text-[#717784]" data-node-id="I1:20348;1096:202190" style={{ fontVariationSettings: '"wdth" 100' }}>{`If you didn’t receive code, `}</p>
                  <p className="relative shrink-0 text-[#0a46a8]" data-node-id="I1:20348;1096:202191" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Resend
                  </p>
                </div>
                <div className="absolute content-stretch flex gap-[21.243px] items-start left-[16.99px] top-[173.49px]" data-node-id="I1:20348;1096:202192">
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20348;1096:202193">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20348;1096:202194" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20348;1096:202195">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20348;1096:202196" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20348;1096:202197">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20348;1096:202198" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20348;1096:202199">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20348;1096:202200" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20348;1096:202201">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20348;1096:202202" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20348;1096:202203">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20348;1096:202204" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20348;1096:206769" data-name="New Password">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20348;1096:206771" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:206772">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:206773" style={{ fontVariationSettings: '"wdth" 100' }}>
                      New Password
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:206774">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:206775" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter new password
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20348;1096:206776" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20348;1096:206777">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:206778">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:206779" style={{ fontVariationSettings: '"wdth" 100' }}>
                        New Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[198.979px] py-[9.914px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20348;1096:206780">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:206781" style={{ fontVariationSettings: '"wdth" 100' }}>
                        ********
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[247.13px]" data-node-id="I1:20348;1096:206782" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20348;1096:206783">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:206784">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:206785" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Confirm Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[198.27px] py-[9.914px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20348;1096:206786">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:206787" style={{ fontVariationSettings: '"wdth" 100' }}>
                        ********
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[361.14px]" data-node-id="I1:20348;1096:206788">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20348;1096:206789" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20348;1096:206790" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Log in</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20348;1096:206791" data-name="Sign in">
                    <div className="h-[11.33px] relative shrink-0 w-[30.449px]" data-node-id="I1:20348;1096:206792" />
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-auto top-[-11.33px] w-[276.162px]" data-node-id="I1:20348;1096:212647" data-name="Home">
                <div className="absolute content-stretch flex items-start left-[9.91px] p-[7.081px] top-[257.04px]" data-node-id="I1:20348;1096:212648">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20348;1096:212649" style={{ fontVariationSettings: '"wdth" 100' }}>
                    What would you like to do
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] h-[259.168px] items-end left-[16.99px] overflow-x-clip overflow-y-auto top-[283.95px]" data-node-id="I1:20348;1096:212650">
                  <div className="content-stretch flex gap-[16.286px] items-start relative shrink-0" data-node-id="I1:20348;1096:212651">
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20348;1096:212652" data-name="customer care">
                      <div className="absolute content-stretch flex items-start left-[4.96px] p-[4.249px] top-[11.33px]" data-node-id="I1:20348;1096:212653" data-name="healthicons:call-centre">
                        <div className="relative shrink-0 size-[25.491px]" data-node-id="I1:20348;1096:212654" data-name="Group">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup29} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20348;1096:212657">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20348;1096:212658" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Customer Care
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20348;1096:212659" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Our customer care service line is available from 8 -9pm week days and 9 - 5 weekends - tap to call us today
                      </p>
                    </div>
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20348;1096:212660">
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[11.33px] left-[8.5px] text-[#0a46a8] text-[12px] top-[47.44px] whitespace-nowrap" data-node-id="I1:20348;1096:212661" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[63.02px] w-[89.93px]" data-node-id="I1:20348;1096:212662" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Request for a driver to pick up or deliver your package for you
                      </p>
                      <div className="absolute h-[23.868px] left-[8.5px] top-[19.12px] w-[28.441px]" data-node-id="I1:20348;1096:212663" data-name="codicon:package">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCodiconPackage} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20348;1096:212665">
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20348;1096:212666" data-name="fund wallet">
                      <div className="absolute h-[26.2px] left-[8.5px] top-[16.29px] w-[24.178px]" data-node-id="I1:20348;1096:212667" data-name="healthicons:call-centre">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthiconsCallCentre} />
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20348;1096:212669">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20348;1096:212670" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Fund your wallet
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20348;1096:212671" style={{ fontVariationSettings: '"wdth" 100' }}>
                        To fund your wallet is as easy as ABC, make use of our fast technology and top-up your wallet today
                      </p>
                    </div>
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20348;1096:212672" data-name="driver">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20348;1096:212673">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20348;1096:212674" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Book a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#0a46a8] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20348;1096:212675" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search for available rider within your area
                      </p>
                      <div className="absolute inset-[17.61%_62.8%_61.64%_7.55%]" data-node-id="I1:20348;1096:212676" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20348;1096:212677">
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20348;1096:212678" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20348;1096:212679">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20348;1096:212680" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enroll as a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20348;1096:212681" style={{ fontVariationSettings: '"wdth" 100' }}>
                        A chance for you to earn as you become one of our delivery agents, enroll and get the necessary trainings from our crew to get started.
                      </p>
                      <div className="absolute inset-[13.21%_68.83%_59.75%_7.55%]" data-node-id="I1:20348;1096:212682" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
                      </div>
                    </div>
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20348;1096:212683" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20348;1096:212684">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20348;1096:212685" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Refer and earn
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20348;1096:212686" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Refer a friend to our platform and stand the chance of winning lots of goodies plus free delivery
                      </p>
                      <div className="absolute left-[8.5px] size-[29.741px] top-[16.29px]" data-node-id="I1:20348;1096:212687" data-name="carbon:two-person-lift">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[8.497px] items-start left-[16.99px] overflow-x-auto overflow-y-clip top-[198.27px] w-[242.173px]" data-node-id="I1:20348;1096:212691" data-name="ads">
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20348;1096:212692">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame50} />
                    </div>
                    <div className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[3.54px] text-[10px] text-white top-[12.04px] w-[49.568px]" data-node-id="I1:20348;1096:212693" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px] mb-0">Tech Meetup</p>
                      <p className="leading-[11.33px]">coming soon</p>
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[4.974px] left-[82.14px] text-[10px] text-white top-[36.82px] whitespace-nowrap" data-node-id="I1:20348;1096:212694" style={{ fontVariationSettings: '"wdth" 100' }}>
                      www.techmeetup
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20348;1096:212695">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame51} />
                    </div>
                    <div className="absolute bg-[#ed3a3a] content-stretch flex items-start left-[29.74px] opacity-70 p-[2.124px] rounded-[12px] top-[7.08px]" data-node-id="I1:20348;1096:212696">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] text-center w-[49.568px]" data-node-id="I1:20348;1096:212697" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Love Revolution
                      </p>
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20348;1096:212698">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame52} />
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20348;1096:212699">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame53} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[17.41px] text-[10px] text-center text-white top-[18.41px] whitespace-nowrap" data-node-id="I1:20348;1096:212700" style={{ fontVariationSettings: '"wdth" 100' }}>
                      The
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[94.93px] text-[10px] text-center text-white top-[18.41px] whitespace-nowrap" data-node-id="I1:20348;1096:212701" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Genius
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20348;1096:212702">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame54} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[56.82px] text-[#ed3a3a] text-[10px] text-center top-[16.29px] whitespace-nowrap" data-node-id="I1:20348;1096:212703" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Cooked Up
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[164.989px] items-center left-[17.7px] top-[181.98px]" data-node-id="I1:20348;1096:212704">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20348;1096:212705" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Special for you
                  </p>
                  <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20348;1096:212706" data-name="vuesax/linear/arrow-square-right">
                    <div className="absolute contents inset-0" data-node-id="I1:20348;1096:212707" data-name="vuesax/linear/arrow-square-right">
                      <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20348;1096:212708" data-name="arrow-square-right">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight8} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white bottom-[-0.36px] h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] w-[276.162px]" data-node-id="I1:20348;1096:212712" data-name="Component 23">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20348;1096:212712;101:4679">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20348;1096:212712;101:4680">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20348;1096:212712;101:4681" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20348;1096:212712;101:4682" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse5} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20348;1096:212712;101:4690" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20348;1096:212712;101:4691">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20348;1096:212712;101:4692" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20348;1096:212712;101:4699" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20348;1096:212712;101:4700">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20348;1096:212712;101:4701" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20348;1096:212712;101:4702" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20348;1096:212712;101:4715" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20348;1096:212712;101:4716">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20348;1096:212712;101:4717" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20348;1096:212712;101:4718" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20348;1096:212712;101:4724" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[10.62px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20348;1096:212712;101:4725" />
                </div>
                <div className="absolute bg-[#0a46a8] h-[64.438px] left-[16.99px] overflow-clip rounded-[6px] top-[89.93px] w-[241.465px]" data-node-id="I1:20348;1096:212714">
                  <div className="absolute left-[-26.2px] size-[86.389px] top-[32.57px]" data-node-id="I1:20348;1096:212715">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[21.243px] left-[8.5px] text-[16px] text-white top-[17.7px] whitespace-nowrap" data-node-id="I1:20348;1096:212716" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Hello Ken
                  </p>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[8.5px] text-[10px] text-white top-[36.11px] whitespace-nowrap" data-node-id="I1:20348;1096:212717" style={{ fontVariationSettings: '"wdth" 100' }}>
                    We trust you are having a great time
                  </p>
                  <div className="absolute left-[182.69px] size-[86.389px] top-[-43.9px]" data-node-id="I1:20348;1096:212718">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                  </div>
                  <div className="absolute left-[212.43px] size-[16.995px] top-[24.08px]" data-node-id="I1:20348;1096:212719" data-name="vuesax/linear/notification">
                    <div className="absolute contents inset-0" data-node-id="I1:20348;1096:212720" data-name="vuesax/linear/notification">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearNotification} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#cfcfcf] content-stretch flex gap-[7.081px] items-start left-[16.99px] pl-[8.497px] pr-[172.779px] py-[6.373px] rounded-[6px] top-[48.86px]" data-node-id="I1:20348;1096:212726">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20348;1096:212727" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Search services
                  </p>
                  <div className="-translate-y-1/2 absolute left-[225.89px] size-[8.497px] top-[calc(50%-0.37px)]" data-node-id="I1:20348;1096:212728" data-name="vuesax/linear/search-normal">
                    <div className="absolute contents inset-0" data-node-id="I1:20348;1096:212729" data-name="vuesax/linear/search-normal">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20349">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20350" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20351" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20352" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20354">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20355" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20355;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20355;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-2.12px] w-[276.162px]" data-node-id="I1:20355;1096:131559" data-name="Log in">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20355;1096:131561" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:131562">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:131563" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Welcome Back
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:131564">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:131565" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Fill in your email and password to continue
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20355;1096:131566" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20355;1096:131567">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:131568">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:131569" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20355;1096:131570">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:131571" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20355;1096:131572">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:131573">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:131574" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex gap-[7.081px] items-start pl-[7.081px] pr-[190.481px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20355;1096:131575">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:131576" style={{ fontVariationSettings: '"wdth" 100' }}>
                        **********
                      </p>
                      <div className="absolute left-[215.27px] size-[9.914px] top-[9.21px]" data-node-id="I1:20355;1096:131577" data-name="vuesax/linear/eye-slash">
                        <div className="absolute contents inset-0" data-node-id="I1:20355;1096:131578" data-name="vuesax/linear/eye-slash">
                          <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20355;1096:131579" data-name="eye-slash">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash5} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[calc(25%+34.66px)] top-[502.05px]" data-node-id="I1:20355;1096:131587" data-name="Facebook google, apple">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:131588">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:131589" style={{ fontVariationSettings: '"wdth" 100' }}>
                      or log in using
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8.497px] items-start relative shrink-0" data-node-id="I1:20355;1096:131590" data-name="Facebook google, apple">
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20355;1096:131591" data-name="akar-icons:facebook-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsFacebookFill} />
                    </div>
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20355;1096:131593" data-name="akar-icons:google-contained-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsGoogleContainedFill} />
                    </div>
                    <div className="bg-[#ec8000] overflow-clip relative rounded-[12px] shrink-0 size-[11.33px]" data-node-id="I1:20355;1096:131595">
                      <div className="absolute left-[0.71px] size-[8.497px] top-[0.71px]" data-node-id="I1:20355;1096:131596" data-name="ant-design:apple-filled">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAntDesignAppleFilled} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[431.24px]" data-node-id="I1:20355;1096:131598">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20355;1096:131599" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20355;1096:131600" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Log in</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20355;1096:131601" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:131602" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Already have an account?
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:131603">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:131604" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign Up
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[80.016px] items-start left-[16.99px] top-[300.24px]" data-node-id="I1:20355;1096:131605">
                  <div className="content-stretch flex gap-[2.832px] items-center relative shrink-0" data-node-id="I1:20355;1096:131606">
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid relative rounded-[6px] shrink-0 size-[9.914px]" data-node-id="I1:20355;1096:131607" data-name="Checkbox" />
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:131608" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Remember password
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:131609" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Forgot Password?
                  </p>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20355;1096:198973" data-name="Forgot password">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20355;1096:198975" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:198976">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:198977" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Forgot Password
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:198978">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:198979" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter your email address
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20355;1096:198980" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20355;1096:198981">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:198982">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:198983" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20355;1096:198984">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:198985" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[275.45px]" data-node-id="I1:20355;1096:198986">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20355;1096:198987" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20355;1096:198988" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Send OTP</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20355;1096:198989" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:198990" style={{ fontVariationSettings: '"wdth" 100' }}>{`Remember password? Back to `}</p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:198991">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:198992" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign in
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20355;1096:202177" data-name="OTP Verification">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[85.68px]" data-node-id="I1:20355;1096:202179" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:202180">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:202181" style={{ fontVariationSettings: '"wdth" 100' }}>
                      OTP Verification
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:202182">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:202183" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter the 6 digit numbers sent to your email
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[275.45px]" data-node-id="I1:20355;1096:202184">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20355;1096:202185" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20355;1096:202186" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Set New Password</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:202187" data-name="Sign in">
                    <div className="h-[11.33px] relative shrink-0 w-[30.449px]" data-node-id="I1:20355;1096:202188" />
                  </div>
                </div>
                <div className="[word-break:break-word] absolute content-stretch flex font-['Roboto'] font-normal items-start leading-[11.33px] left-[calc(25%-3.58px)] text-[10px] top-[204.64px] whitespace-nowrap" data-node-id="I1:20355;1096:202189">
                  <p className="relative shrink-0 text-[#717784]" data-node-id="I1:20355;1096:202190" style={{ fontVariationSettings: '"wdth" 100' }}>{`If you didn’t receive code, `}</p>
                  <p className="relative shrink-0 text-[#0a46a8]" data-node-id="I1:20355;1096:202191" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Resend
                  </p>
                </div>
                <div className="absolute content-stretch flex gap-[21.243px] items-start left-[16.99px] top-[173.49px]" data-node-id="I1:20355;1096:202192">
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20355;1096:202193">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20355;1096:202194" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20355;1096:202195">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20355;1096:202196" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20355;1096:202197">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20355;1096:202198" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20355;1096:202199">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20355;1096:202200" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20355;1096:202201">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20355;1096:202202" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20355;1096:202203">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20355;1096:202204" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20355;1096:206769" data-name="New Password">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20355;1096:206771" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:206772">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:206773" style={{ fontVariationSettings: '"wdth" 100' }}>
                      New Password
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:206774">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:206775" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter new password
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20355;1096:206776" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20355;1096:206777">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:206778">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:206779" style={{ fontVariationSettings: '"wdth" 100' }}>
                        New Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[198.979px] py-[9.914px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20355;1096:206780">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:206781" style={{ fontVariationSettings: '"wdth" 100' }}>
                        ********
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[247.13px]" data-node-id="I1:20355;1096:206782" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20355;1096:206783">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:206784">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:206785" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Confirm Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[198.27px] py-[9.914px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20355;1096:206786">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:206787" style={{ fontVariationSettings: '"wdth" 100' }}>
                        ********
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[361.14px]" data-node-id="I1:20355;1096:206788">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20355;1096:206789" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20355;1096:206790" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Log in</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:206791" data-name="Sign in">
                    <div className="h-[11.33px] relative shrink-0 w-[30.449px]" data-node-id="I1:20355;1096:206792" />
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-auto top-[-11.33px] w-[276.162px]" data-node-id="I1:20355;1096:212647" data-name="Home">
                <div className="absolute content-stretch flex items-start left-[9.91px] p-[7.081px] top-[257.04px]" data-node-id="I1:20355;1096:212648">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:212649" style={{ fontVariationSettings: '"wdth" 100' }}>
                    What would you like to do
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] h-[259.168px] items-end left-[16.99px] overflow-x-clip overflow-y-auto top-[283.95px]" data-node-id="I1:20355;1096:212650">
                  <div className="content-stretch flex gap-[16.286px] items-start relative shrink-0" data-node-id="I1:20355;1096:212651">
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20355;1096:212652" data-name="customer care">
                      <div className="absolute content-stretch flex items-start left-[4.96px] p-[4.249px] top-[11.33px]" data-node-id="I1:20355;1096:212653" data-name="healthicons:call-centre">
                        <div className="relative shrink-0 size-[25.491px]" data-node-id="I1:20355;1096:212654" data-name="Group">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup29} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20355;1096:212657">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:212658" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Customer Care
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20355;1096:212659" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Our customer care service line is available from 8 -9pm week days and 9 - 5 weekends - tap to call us today
                      </p>
                    </div>
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20355;1096:212660">
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[11.33px] left-[8.5px] text-[#0a46a8] text-[12px] top-[47.44px] whitespace-nowrap" data-node-id="I1:20355;1096:212661" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[63.02px] w-[89.93px]" data-node-id="I1:20355;1096:212662" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Request for a driver to pick up or deliver your package for you
                      </p>
                      <div className="absolute h-[23.868px] left-[8.5px] top-[19.12px] w-[28.441px]" data-node-id="I1:20355;1096:212663" data-name="codicon:package">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCodiconPackage} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20355;1096:212665">
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20355;1096:212666" data-name="fund wallet">
                      <div className="absolute h-[26.2px] left-[8.5px] top-[16.29px] w-[24.178px]" data-node-id="I1:20355;1096:212667" data-name="healthicons:call-centre">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthiconsCallCentre} />
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20355;1096:212669">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:212670" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Fund your wallet
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20355;1096:212671" style={{ fontVariationSettings: '"wdth" 100' }}>
                        To fund your wallet is as easy as ABC, make use of our fast technology and top-up your wallet today
                      </p>
                    </div>
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20355;1096:212672" data-name="driver">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20355;1096:212673">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:212674" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Book a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#0a46a8] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20355;1096:212675" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search for available rider within your area
                      </p>
                      <div className="absolute inset-[17.61%_62.8%_61.64%_7.55%]" data-node-id="I1:20355;1096:212676" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20355;1096:212677">
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20355;1096:212678" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20355;1096:212679">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:212680" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enroll as a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20355;1096:212681" style={{ fontVariationSettings: '"wdth" 100' }}>
                        A chance for you to earn as you become one of our delivery agents, enroll and get the necessary trainings from our crew to get started.
                      </p>
                      <div className="absolute inset-[13.21%_68.83%_59.75%_7.55%]" data-node-id="I1:20355;1096:212682" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
                      </div>
                    </div>
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20355;1096:212683" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20355;1096:212684">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:212685" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Refer and earn
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20355;1096:212686" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Refer a friend to our platform and stand the chance of winning lots of goodies plus free delivery
                      </p>
                      <div className="absolute left-[8.5px] size-[29.741px] top-[16.29px]" data-node-id="I1:20355;1096:212687" data-name="carbon:two-person-lift">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[8.497px] items-start left-[16.99px] overflow-x-auto overflow-y-clip top-[198.27px] w-[242.173px]" data-node-id="I1:20355;1096:212691" data-name="ads">
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20355;1096:212692">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame50} />
                    </div>
                    <div className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[3.54px] text-[10px] text-white top-[12.04px] w-[49.568px]" data-node-id="I1:20355;1096:212693" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px] mb-0">Tech Meetup</p>
                      <p className="leading-[11.33px]">coming soon</p>
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[4.974px] left-[82.14px] text-[10px] text-white top-[36.82px] whitespace-nowrap" data-node-id="I1:20355;1096:212694" style={{ fontVariationSettings: '"wdth" 100' }}>
                      www.techmeetup
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20355;1096:212695">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame51} />
                    </div>
                    <div className="absolute bg-[#ed3a3a] content-stretch flex items-start left-[29.74px] opacity-70 p-[2.124px] rounded-[12px] top-[7.08px]" data-node-id="I1:20355;1096:212696">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] text-center w-[49.568px]" data-node-id="I1:20355;1096:212697" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Love Revolution
                      </p>
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20355;1096:212698">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame52} />
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20355;1096:212699">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame53} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[17.41px] text-[10px] text-center text-white top-[18.41px] whitespace-nowrap" data-node-id="I1:20355;1096:212700" style={{ fontVariationSettings: '"wdth" 100' }}>
                      The
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[94.93px] text-[10px] text-center text-white top-[18.41px] whitespace-nowrap" data-node-id="I1:20355;1096:212701" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Genius
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20355;1096:212702">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame54} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[56.82px] text-[#ed3a3a] text-[10px] text-center top-[16.29px] whitespace-nowrap" data-node-id="I1:20355;1096:212703" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Cooked Up
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[164.989px] items-center left-[17.7px] top-[181.98px]" data-node-id="I1:20355;1096:212704">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:212705" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Special for you
                  </p>
                  <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20355;1096:212706" data-name="vuesax/linear/arrow-square-right">
                    <div className="absolute contents inset-0" data-node-id="I1:20355;1096:212707" data-name="vuesax/linear/arrow-square-right">
                      <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20355;1096:212708" data-name="arrow-square-right">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight8} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white bottom-[-0.36px] h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] w-[276.162px]" data-node-id="I1:20355;1096:212712" data-name="Component 23">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20355;1096:212712;101:4679">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20355;1096:212712;101:4680">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20355;1096:212712;101:4681" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20355;1096:212712;101:4682" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse5} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:212712;101:4690" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20355;1096:212712;101:4691">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20355;1096:212712;101:4692" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:212712;101:4699" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20355;1096:212712;101:4700">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20355;1096:212712;101:4701" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20355;1096:212712;101:4702" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:212712;101:4715" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20355;1096:212712;101:4716">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20355;1096:212712;101:4717" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20355;1096:212712;101:4718" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:212712;101:4724" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[10.62px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20355;1096:212712;101:4725" />
                </div>
                <div className="absolute bg-[#0a46a8] h-[64.438px] left-[16.99px] overflow-clip rounded-[6px] top-[89.93px] w-[241.465px]" data-node-id="I1:20355;1096:212714">
                  <div className="absolute left-[-26.2px] size-[86.389px] top-[32.57px]" data-node-id="I1:20355;1096:212715">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[21.243px] left-[8.5px] text-[16px] text-white top-[17.7px] whitespace-nowrap" data-node-id="I1:20355;1096:212716" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Hello Ken
                  </p>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[8.5px] text-[10px] text-white top-[36.11px] whitespace-nowrap" data-node-id="I1:20355;1096:212717" style={{ fontVariationSettings: '"wdth" 100' }}>
                    We trust you are having a great time
                  </p>
                  <div className="absolute left-[182.69px] size-[86.389px] top-[-43.9px]" data-node-id="I1:20355;1096:212718">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                  </div>
                  <div className="absolute left-[212.43px] size-[16.995px] top-[24.08px]" data-node-id="I1:20355;1096:212719" data-name="vuesax/linear/notification">
                    <div className="absolute contents inset-0" data-node-id="I1:20355;1096:212720" data-name="vuesax/linear/notification">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearNotification} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#cfcfcf] content-stretch flex gap-[7.081px] items-start left-[16.99px] pl-[8.497px] pr-[172.779px] py-[6.373px] rounded-[6px] top-[48.86px]" data-node-id="I1:20355;1096:212726">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20355;1096:212727" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Search services
                  </p>
                  <div className="-translate-y-1/2 absolute left-[225.89px] size-[8.497px] top-[calc(50%-0.37px)]" data-node-id="I1:20355;1096:212728" data-name="vuesax/linear/search-normal">
                    <div className="absolute contents inset-0" data-node-id="I1:20355;1096:212729" data-name="vuesax/linear/search-normal">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20355;1096:222470" data-name="Profile">
                <div className="absolute bg-white h-[76.476px] left-0 overflow-clip shadow-[0px_1.416px_3.541px_0px_#00000026] top-0 w-[276.162px]" data-node-id="I1:20355;1096:222472">
                </div>
                <div className="absolute content-stretch flex gap-[87.805px] items-center left-[17.7px] top-[46.74px]" data-node-id="I1:20355;1096:222474">
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20355;1096:222475">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20355;1096:222476" data-name="vuesax/linear/arrow-square-right">
                          <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20355;1096:222477" data-name="arrow-square-right">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight9} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20355;1096:222481">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:222482" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Profile
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[71.519px] items-center left-[16.99px] top-[101.97px]" data-node-id="I1:20355;1096:222483" data-name="profilr">
                  <div className="content-stretch flex gap-[8.497px] items-center relative shrink-0" data-node-id="I1:20355;1096:222484">
                    <div className="border-[#cfcfcf] border-[0.708px] border-solid relative rounded-[9999px] shrink-0 size-[42.487px]" data-node-id="I1:20355;1096:222485">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame83} />
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20355;1096:222486">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222487">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:222488" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Ken Nwaeze
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20355;1096:222489">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222490">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222491" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Current balance:
                          </p>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222492">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222493" style={{ fontVariationSettings: '"wdth" 100' }}>
                            N10,712:00
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222494" data-name="vuesax/linear/eye-slash">
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20355;1096:222495" data-name="vuesax/linear/eye-slash">
                      <div className="col-1 ml-0 mt-0 relative row-1 size-[9.914px]" data-node-id="I1:20355;1096:222496" data-name="eye-slash">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash6} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] h-[43.903px] items-start justify-center left-[17.7px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[194.02px] w-[242.173px]" data-node-id="I1:20355;1096:222504" data-name="edit profile">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.05px)] w-[2.493px]" data-node-id="I1:20355;1096:222505">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col gap-[2.832px] items-start left-[28.32px] top-[9.21px]" data-node-id="I1:20355;1096:222507">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="I1:20355;1096:222508">
                      <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20355;1096:222509">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222510">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:222511" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Edit Profile
                          </p>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222512">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222513" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Name, phone no, address, email ...
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex items-center left-[-19.83px] top-[3.54px]" data-node-id="I1:20355;1096:222514" data-name="iconoir:profile-circled">
                      <div className="relative shrink-0 size-[13.454px]" data-node-id="I1:20355;1096:222515" data-name="Group">
                        <div className="absolute inset-[-3.75%]">
                          <img alt="" className="block max-w-none size-full" src={imgGroup3} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[17.7px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[246.42px] w-[242.173px]" data-node-id="I1:20355;1096:222518" data-name="statement">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.38px)] w-[2.493px]" data-node-id="I1:20355;1096:222519">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20355;1096:222521">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="I1:20355;1096:222522" data-name="healthicons:i-certificate-paper-outline">
                      <div className="h-[16.185px] relative shrink-0 w-[11.33px]" data-node-id="I1:20355;1096:222523" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup31} />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start px-[2.832px] relative shrink-0" data-node-id="I1:20355;1096:222527">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222528">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:222529" style={{ fontVariationSettings: '"wdth" 100' }}>{`Statements & Reports`}</p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222530">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222531" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Download transaction details, orders, deliveries
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[17.7px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[298.82px] w-[242.173px]" data-node-id="I1:20355;1096:222532">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.38px)] w-[2.493px]" data-node-id="I1:20355;1096:222533">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20355;1096:222535">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222536" data-name="vuesax/linear/notification">
                      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20355;1096:222537" data-name="vuesax/linear/notification">
                        <div className="col-1 ml-0 mt-0 relative row-1 size-[14.162px]" data-node-id="I1:20355;1096:222538" data-name="notification">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotification1} />
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20355;1096:222543">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222544">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:222545" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Notification Settings
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222546">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222547" style={{ fontVariationSettings: '"wdth" 100' }}>{`mute, unmute, set location & tracking setting`}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[17.7px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[351.22px] w-[242.173px]" data-node-id="I1:20355;1096:222548">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.38px)] w-[2.493px]" data-node-id="I1:20355;1096:222549">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20355;1096:222551">
                    <div className="relative shrink-0 size-[15.578px]" data-node-id="I1:20355;0:2" data-name="vuesax/linear/wallet-2">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet7} />
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20355;1096:222558">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222559">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:222560" style={{ fontVariationSettings: '"wdth" 100' }}>{`Card & Bank account settings`}</p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222561">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222562" style={{ fontVariationSettings: '"wdth" 100' }}>
                          change cards, delete card details
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[17.7px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[403.62px] w-[242.173px]" data-node-id="I1:20355;1096:222563">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.38px)] w-[2.493px]" data-node-id="I1:20355;1096:222564">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20355;1096:222566">
                    <div className="h-[18.765px] relative shrink-0 w-[20.74px]" data-node-id="I1:20355;1096:222567" data-name="carbon:two-person-lift">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift1} />
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20355;1096:222571">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222572">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:222573" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Referrals
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222574">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222575" style={{ fontVariationSettings: '"wdth" 100' }}>
                          check no of friends and earn
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[16.99px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[456.02px] w-[242.173px]" data-node-id="I1:20355;1096:222576">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.38px)] w-[2.493px]" data-node-id="I1:20355;1096:222577">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20355;1096:222579">
                    <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20355;0:3" data-name="vuesax/linear/map">
                      <div className="absolute contents inset-0" data-node-id="I1:20355;0:3;1096:222581" data-name="vuesax/linear/map">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearMap} />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20355;1096:222589">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222590">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:222591" style={{ fontVariationSettings: '"wdth" 100' }}>
                          About Us
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222592">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222593" style={{ fontVariationSettings: '"wdth" 100' }}>
                          know more about us, terms and conditions
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[16.99px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[508.42px] w-[242.173px]" data-node-id="I1:20355;1096:222594">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.3px)] w-[2.493px]" data-node-id="I1:20355;1096:222595">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20355;1096:222597">
                    <div className="h-[16.995px] relative shrink-0 w-[18.472px]" data-node-id="I1:20355;1096:222598" data-name="ic:round-log-out">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcRoundLogOut} />
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1:20355;1096:222601">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222602">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:222603" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Log Out
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[119.67px] items-center left-[16.99px] top-[162.16px]" data-node-id="I1:20355;1096:222604">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20355;1096:222605">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20355;1096:222606" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enable dark Mode
                    </p>
                  </div>
                  <div className="h-[18.411px] relative shrink-0 w-[30.493px]" data-node-id="I1:20355;1096:222607" data-name="toggle">
                    <div className="absolute bg-[#d7d7d7] cursor-pointer h-[14.959px] left-0 rounded-[9999px] top-[1.73px] w-[28.767px]" data-node-id="I1:20355;1096:222607;23:2529">
                      <div className="absolute bg-white left-[1.73px] rounded-[16px] size-[12.657px] top-[1.15px]" data-node-id="I1:20355;1096:222607;23:2530" />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] top-[555.16px] w-[276.162px]" data-node-id="I1:20355;1096:222608" data-name="Component 22">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20355;1096:222608;101:4823">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20355;1096:222608;101:4824">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20355;1096:222608;101:4825" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20355;1096:222608;101:4826" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse4} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222608;101:4834" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20355;1096:222608;101:4835">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20355;1096:222608;101:4836" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222608;101:4843" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20355;1096:222608;101:4844">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20355;1096:222608;101:4845" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20355;1096:222608;101:4846" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222608;101:4859" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20355;1096:222608;101:4860">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20355;1096:222608;101:4861" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20355;1096:222608;101:4862" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle4} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20355;1096:222608;101:4868" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[238.63px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20355;1096:222608;101:4869" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20356">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20357" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20358" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20359" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20361">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20362" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20362;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20362;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-2.12px] w-[276.162px]" data-node-id="I1:20362;1096:131559" data-name="Log in">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20362;1096:131561" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:131562">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:131563" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Welcome Back
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:131564">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:131565" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Fill in your email and password to continue
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20362;1096:131566" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20362;1096:131567">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:131568">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:131569" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20362;1096:131570">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:131571" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20362;1096:131572">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:131573">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:131574" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex gap-[7.081px] items-start pl-[7.081px] pr-[190.481px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20362;1096:131575">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:131576" style={{ fontVariationSettings: '"wdth" 100' }}>
                        **********
                      </p>
                      <div className="absolute left-[215.27px] size-[9.914px] top-[9.21px]" data-node-id="I1:20362;1096:131577" data-name="vuesax/linear/eye-slash">
                        <div className="absolute contents inset-0" data-node-id="I1:20362;1096:131578" data-name="vuesax/linear/eye-slash">
                          <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20362;1096:131579" data-name="eye-slash">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash5} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[calc(25%+34.66px)] top-[502.05px]" data-node-id="I1:20362;1096:131587" data-name="Facebook google, apple">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:131588">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:131589" style={{ fontVariationSettings: '"wdth" 100' }}>
                      or log in using
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[8.497px] items-start relative shrink-0" data-node-id="I1:20362;1096:131590" data-name="Facebook google, apple">
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20362;1096:131591" data-name="akar-icons:facebook-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsFacebookFill} />
                    </div>
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20362;1096:131593" data-name="akar-icons:google-contained-fill">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsGoogleContainedFill} />
                    </div>
                    <div className="bg-[#ec8000] overflow-clip relative rounded-[12px] shrink-0 size-[11.33px]" data-node-id="I1:20362;1096:131595">
                      <div className="absolute left-[0.71px] size-[8.497px] top-[0.71px]" data-node-id="I1:20362;1096:131596" data-name="ant-design:apple-filled">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAntDesignAppleFilled} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[431.24px]" data-node-id="I1:20362;1096:131598">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:131599" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20362;1096:131600" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Log in</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20362;1096:131601" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:131602" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Already have an account?
                    </p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:131603">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:131604" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign Up
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[80.016px] items-start left-[16.99px] top-[300.24px]" data-node-id="I1:20362;1096:131605">
                  <div className="content-stretch flex gap-[2.832px] items-center relative shrink-0" data-node-id="I1:20362;1096:131606">
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid relative rounded-[6px] shrink-0 size-[9.914px]" data-node-id="I1:20362;1096:131607" data-name="Checkbox" />
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:131608" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Remember password
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:131609" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Forgot Password?
                  </p>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20362;1096:198973" data-name="Forgot password">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20362;1096:198975" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:198976">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:198977" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Forgot Password
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:198978">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:198979" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter your email address
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20362;1096:198980" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20362;1096:198981">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:198982">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:198983" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Email Address
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[129.584px] py-[9.914px] relative rounded-[6px] shrink-0" data-node-id="I1:20362;1096:198984">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:198985" style={{ fontVariationSettings: '"wdth" 100' }}>
                        nwaezeken@gmail.com
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[275.45px]" data-node-id="I1:20362;1096:198986">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:198987" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20362;1096:198988" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Send OTP</p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[0.708px] items-start relative shrink-0" data-node-id="I1:20362;1096:198989" data-name="Sign in">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:198990" style={{ fontVariationSettings: '"wdth" 100' }}>{`Remember password? Back to `}</p>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:198991">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:198992" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Sign in
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20362;1096:202177" data-name="OTP Verification">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[85.68px]" data-node-id="I1:20362;1096:202179" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:202180">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:202181" style={{ fontVariationSettings: '"wdth" 100' }}>
                      OTP Verification
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:202182">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:202183" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter the 6 digit numbers sent to your email
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[275.45px]" data-node-id="I1:20362;1096:202184">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:202185" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20362;1096:202186" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Set New Password</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:202187" data-name="Sign in">
                    <div className="h-[11.33px] relative shrink-0 w-[30.449px]" data-node-id="I1:20362;1096:202188" />
                  </div>
                </div>
                <div className="[word-break:break-word] absolute content-stretch flex font-['Roboto'] font-normal items-start leading-[11.33px] left-[calc(25%-3.58px)] text-[10px] top-[204.64px] whitespace-nowrap" data-node-id="I1:20362;1096:202189">
                  <p className="relative shrink-0 text-[#717784]" data-node-id="I1:20362;1096:202190" style={{ fontVariationSettings: '"wdth" 100' }}>{`If you didn’t receive code, `}</p>
                  <p className="relative shrink-0 text-[#0a46a8]" data-node-id="I1:20362;1096:202191" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Resend
                  </p>
                </div>
                <div className="absolute content-stretch flex gap-[21.243px] items-start left-[16.99px] top-[173.49px]" data-node-id="I1:20362;1096:202192">
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20362;1096:202193">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20362;1096:202194" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20362;1096:202195">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20362;1096:202196" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20362;1096:202197">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20362;1096:202198" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20362;1096:202199">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20362;1096:202200" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20362;1096:202201">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20362;1096:202202" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid overflow-clip relative shrink-0 size-[22.659px]" data-node-id="I1:20362;1096:202203">
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[7.79px] text-[10px] text-black top-[4.96px] whitespace-nowrap" data-node-id="I1:20362;1096:202204" style={{ fontVariationSettings: '"wdth" 100' }}>
                      2
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20362;1096:206769" data-name="New Password">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[109.76px]" data-node-id="I1:20362;1096:206771" data-name="create account">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:206772">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[21.243px] relative shrink-0 text-[#1f2430] text-[16px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:206773" style={{ fontVariationSettings: '"wdth" 100' }}>
                      New Password
                    </p>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:206774">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:206775" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enter new password
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[181.98px]" data-node-id="I1:20362;1096:206776" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20362;1096:206777">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:206778">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:206779" style={{ fontVariationSettings: '"wdth" 100' }}>
                        New Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[198.979px] py-[9.914px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:206780">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:206781" style={{ fontVariationSettings: '"wdth" 100' }}>
                        ********
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-[16.99px] top-[247.13px]" data-node-id="I1:20362;1096:206782" data-name="input firld">
                  <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20362;1096:206783">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:206784">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:206785" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Confirm Password
                      </p>
                    </div>
                    <div className="border-[#a7a7a7] border-[0.708px] border-solid content-stretch flex items-start pl-[7.081px] pr-[198.27px] py-[9.914px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:206786">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:206787" style={{ fontVariationSettings: '"wdth" 100' }}>
                        ********
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[16.99px] top-[361.14px]" data-node-id="I1:20362;1096:206788">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:206789" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20362;1096:206790" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Log in</p>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:206791" data-name="Sign in">
                    <div className="h-[11.33px] relative shrink-0 w-[30.449px]" data-node-id="I1:20362;1096:206792" />
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-auto top-[-11.33px] w-[276.162px]" data-node-id="I1:20362;1096:212647" data-name="Home">
                <div className="absolute content-stretch flex items-start left-[9.91px] p-[7.081px] top-[257.04px]" data-node-id="I1:20362;1096:212648">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:212649" style={{ fontVariationSettings: '"wdth" 100' }}>
                    What would you like to do
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[16.995px] h-[259.168px] items-end left-[16.99px] overflow-x-clip overflow-y-auto top-[283.95px]" data-node-id="I1:20362;1096:212650">
                  <div className="content-stretch flex gap-[16.286px] items-start relative shrink-0" data-node-id="I1:20362;1096:212651">
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20362;1096:212652" data-name="customer care">
                      <div className="absolute content-stretch flex items-start left-[4.96px] p-[4.249px] top-[11.33px]" data-node-id="I1:20362;1096:212653" data-name="healthicons:call-centre">
                        <div className="relative shrink-0 size-[25.491px]" data-node-id="I1:20362;1096:212654" data-name="Group">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup29} />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20362;1096:212657">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:212658" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Customer Care
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20362;1096:212659" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Our customer care service line is available from 8 -9pm week days and 9 - 5 weekends - tap to call us today
                      </p>
                    </div>
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20362;1096:212660">
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[11.33px] left-[8.5px] text-[#0a46a8] text-[12px] top-[47.44px] whitespace-nowrap" data-node-id="I1:20362;1096:212661" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[63.02px] w-[89.93px]" data-node-id="I1:20362;1096:212662" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Request for a driver to pick up or deliver your package for you
                      </p>
                      <div className="absolute h-[23.868px] left-[8.5px] top-[19.12px] w-[28.441px]" data-node-id="I1:20362;1096:212663" data-name="codicon:package">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCodiconPackage} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20362;1096:212665">
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20362;1096:212666" data-name="fund wallet">
                      <div className="absolute h-[26.2px] left-[8.5px] top-[16.29px] w-[24.178px]" data-node-id="I1:20362;1096:212667" data-name="healthicons:call-centre">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthiconsCallCentre} />
                      </div>
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20362;1096:212669">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:212670" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Fund your wallet
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20362;1096:212671" style={{ fontVariationSettings: '"wdth" 100' }}>
                        To fund your wallet is as easy as ABC, make use of our fast technology and top-up your wallet today
                      </p>
                    </div>
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20362;1096:212672" data-name="driver">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20362;1096:212673">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:212674" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Book a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#0a46a8] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20362;1096:212675" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search for available rider within your area
                      </p>
                      <div className="absolute inset-[17.61%_62.8%_61.64%_7.55%]" data-node-id="I1:20362;1096:212676" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector2} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[15.578px] items-start relative shrink-0" data-node-id="I1:20362;1096:212677">
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20362;1096:212678" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20362;1096:212679">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:212680" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enroll as a rider
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20362;1096:212681" style={{ fontVariationSettings: '"wdth" 100' }}>
                        A chance for you to earn as you become one of our delivery agents, enroll and get the necessary trainings from our crew to get started.
                      </p>
                      <div className="absolute inset-[13.21%_68.83%_59.75%_7.55%]" data-node-id="I1:20362;1096:212682" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector3} />
                      </div>
                    </div>
                    <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.416px_3.541px_0px_#00000026] shrink-0 size-[112.589px]" data-node-id="I1:20362;1096:212683" data-name="fund wallet">
                      <div className="absolute content-stretch flex items-start left-[8.5px] top-[49.57px]" data-node-id="I1:20362;1096:212684">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:212685" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Refer and earn
                        </p>
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[7.036px] left-[8.5px] text-[#1f2430] text-[10px] top-[64.44px] w-[89.93px]" data-node-id="I1:20362;1096:212686" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Refer a friend to our platform and stand the chance of winning lots of goodies plus free delivery
                      </p>
                      <div className="absolute left-[8.5px] size-[29.741px] top-[16.29px]" data-node-id="I1:20362;1096:212687" data-name="carbon:two-person-lift">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[8.497px] items-start left-[16.99px] overflow-x-auto overflow-y-clip top-[198.27px] w-[242.173px]" data-node-id="I1:20362;1096:212691" data-name="ads">
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20362;1096:212692">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame50} />
                    </div>
                    <div className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[3.54px] text-[10px] text-white top-[12.04px] w-[49.568px]" data-node-id="I1:20362;1096:212693" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px] mb-0">Tech Meetup</p>
                      <p className="leading-[11.33px]">coming soon</p>
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[4.974px] left-[82.14px] text-[10px] text-white top-[36.82px] whitespace-nowrap" data-node-id="I1:20362;1096:212694" style={{ fontVariationSettings: '"wdth" 100' }}>
                      www.techmeetup
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20362;1096:212695">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame51} />
                    </div>
                    <div className="absolute bg-[#ed3a3a] content-stretch flex items-start left-[29.74px] opacity-70 p-[2.124px] rounded-[12px] top-[7.08px]" data-node-id="I1:20362;1096:212696">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] text-center w-[49.568px]" data-node-id="I1:20362;1096:212697" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Love Revolution
                      </p>
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20362;1096:212698">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame52} />
                    </div>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20362;1096:212699">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame53} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[17.41px] text-[10px] text-center text-white top-[18.41px] whitespace-nowrap" data-node-id="I1:20362;1096:212700" style={{ fontVariationSettings: '"wdth" 100' }}>
                      The
                    </p>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[94.93px] text-[10px] text-center text-white top-[18.41px] whitespace-nowrap" data-node-id="I1:20362;1096:212701" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Genius
                    </p>
                  </div>
                  <div className="border-[#ec8000] border-[0.708px] border-solid h-[45.319px] overflow-clip relative rounded-[6px] shrink-0 w-[117.546px]" data-node-id="I1:20362;1096:212702">
                    <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                      <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame54} />
                    </div>
                    <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[56.82px] text-[#ed3a3a] text-[10px] text-center top-[16.29px] whitespace-nowrap" data-node-id="I1:20362;1096:212703" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Cooked Up
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[164.989px] items-center left-[17.7px] top-[181.98px]" data-node-id="I1:20362;1096:212704">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:212705" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Special for you
                  </p>
                  <div className="relative shrink-0 size-[9.914px]" data-node-id="I1:20362;1096:212706" data-name="vuesax/linear/arrow-square-right">
                    <div className="absolute contents inset-0" data-node-id="I1:20362;1096:212707" data-name="vuesax/linear/arrow-square-right">
                      <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="I1:20362;1096:212708" data-name="arrow-square-right">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight8} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white bottom-[-0.36px] h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] w-[276.162px]" data-node-id="I1:20362;1096:212712" data-name="Component 23">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20362;1096:212712;101:4679">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:212712;101:4680">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:212712;101:4681" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20362;1096:212712;101:4682" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse5} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:212712;101:4690" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:212712;101:4691">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:212712;101:4692" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:212712;101:4699" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:212712;101:4700">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:212712;101:4701" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20362;1096:212712;101:4702" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:212712;101:4715" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:212712;101:4716">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:212712;101:4717" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20362;1096:212712;101:4718" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:212712;101:4724" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[10.62px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20362;1096:212712;101:4725" />
                </div>
                <div className="absolute bg-[#0a46a8] h-[64.438px] left-[16.99px] overflow-clip rounded-[6px] top-[89.93px] w-[241.465px]" data-node-id="I1:20362;1096:212714">
                  <div className="absolute left-[-26.2px] size-[86.389px] top-[32.57px]" data-node-id="I1:20362;1096:212715">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[21.243px] left-[8.5px] text-[16px] text-white top-[17.7px] whitespace-nowrap" data-node-id="I1:20362;1096:212716" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Hello Ken
                  </p>
                  <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[8.5px] text-[10px] text-white top-[36.11px] whitespace-nowrap" data-node-id="I1:20362;1096:212717" style={{ fontVariationSettings: '"wdth" 100' }}>
                    We trust you are having a great time
                  </p>
                  <div className="absolute left-[182.69px] size-[86.389px] top-[-43.9px]" data-node-id="I1:20362;1096:212718">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                  </div>
                  <div className="absolute left-[212.43px] size-[16.995px] top-[24.08px]" data-node-id="I1:20362;1096:212719" data-name="vuesax/linear/notification">
                    <div className="absolute contents inset-0" data-node-id="I1:20362;1096:212720" data-name="vuesax/linear/notification">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearNotification} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#cfcfcf] content-stretch flex gap-[7.081px] items-start left-[16.99px] pl-[8.497px] pr-[172.779px] py-[6.373px] rounded-[6px] top-[48.86px]" data-node-id="I1:20362;1096:212726">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="I1:20362;1096:212727" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Search services
                  </p>
                  <div className="-translate-y-1/2 absolute left-[225.89px] size-[8.497px] top-[calc(50%-0.37px)]" data-node-id="I1:20362;1096:212728" data-name="vuesax/linear/search-normal">
                    <div className="absolute contents inset-0" data-node-id="I1:20362;1096:212729" data-name="vuesax/linear/search-normal">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20362;1096:222470" data-name="Profile">
                <div className="absolute bg-white h-[76.476px] left-0 overflow-clip shadow-[0px_1.416px_3.541px_0px_#00000026] top-0 w-[276.162px]" data-node-id="I1:20362;1096:222472">
                </div>
                <div className="absolute content-stretch flex gap-[87.805px] items-center left-[17.7px] top-[46.74px]" data-node-id="I1:20362;1096:222474">
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20362;1096:222475">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20362;1096:222476" data-name="vuesax/linear/arrow-square-right">
                          <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20362;1096:222477" data-name="arrow-square-right">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight9} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20362;1096:222481">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:222482" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Profile
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[71.519px] items-center left-[16.99px] top-[101.97px]" data-node-id="I1:20362;1096:222483" data-name="profilr">
                  <div className="content-stretch flex gap-[8.497px] items-center relative shrink-0" data-node-id="I1:20362;1096:222484">
                    <div className="border-[#cfcfcf] border-[0.708px] border-solid relative rounded-[9999px] shrink-0 size-[42.487px]" data-node-id="I1:20362;1096:222485">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame83} />
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20362;1096:222486">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222487">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:222488" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Ken Nwaeze
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20362;1096:222489">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222490">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222491" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Current balance:
                          </p>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222492">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222493" style={{ fontVariationSettings: '"wdth" 100' }}>
                            N10,712:00
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222494" data-name="vuesax/linear/eye-slash">
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20362;1096:222495" data-name="vuesax/linear/eye-slash">
                      <div className="col-1 ml-0 mt-0 relative row-1 size-[9.914px]" data-node-id="I1:20362;1096:222496" data-name="eye-slash">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash6} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] h-[43.903px] items-start justify-center left-[17.7px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[194.02px] w-[242.173px]" data-node-id="I1:20362;1096:222504" data-name="edit profile">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.05px)] w-[2.493px]" data-node-id="I1:20362;1096:222505">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="absolute content-stretch flex flex-col gap-[2.832px] items-start left-[28.32px] top-[9.21px]" data-node-id="I1:20362;1096:222507">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="I1:20362;1096:222508">
                      <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20362;1096:222509">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222510">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:222511" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Edit Profile
                          </p>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222512">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222513" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Name, phone no, address, email ...
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex items-center left-[-19.83px] top-[3.54px]" data-node-id="I1:20362;1096:222514" data-name="iconoir:profile-circled">
                      <div className="relative shrink-0 size-[13.454px]" data-node-id="I1:20362;1096:222515" data-name="Group">
                        <div className="absolute inset-[-3.75%]">
                          <img alt="" className="block max-w-none size-full" src={imgGroup3} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[17.7px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[246.42px] w-[242.173px]" data-node-id="I1:20362;1096:222518" data-name="statement">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.38px)] w-[2.493px]" data-node-id="I1:20362;1096:222519">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20362;1096:222521">
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="I1:20362;1096:222522" data-name="healthicons:i-certificate-paper-outline">
                      <div className="h-[16.185px] relative shrink-0 w-[11.33px]" data-node-id="I1:20362;1096:222523" data-name="Group">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup31} />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start px-[2.832px] relative shrink-0" data-node-id="I1:20362;1096:222527">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222528">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:222529" style={{ fontVariationSettings: '"wdth" 100' }}>{`Statements & Reports`}</p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222530">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222531" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Download transaction details, orders, deliveries
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[17.7px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[298.82px] w-[242.173px]" data-node-id="I1:20362;1096:222532">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.38px)] w-[2.493px]" data-node-id="I1:20362;1096:222533">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20362;1096:222535">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222536" data-name="vuesax/linear/notification">
                      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20362;1096:222537" data-name="vuesax/linear/notification">
                        <div className="col-1 ml-0 mt-0 relative row-1 size-[14.162px]" data-node-id="I1:20362;1096:222538" data-name="notification">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotification1} />
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20362;1096:222543">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222544">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:222545" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Notification Settings
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222546">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222547" style={{ fontVariationSettings: '"wdth" 100' }}>{`mute, unmute, set location & tracking setting`}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[17.7px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[351.22px] w-[242.173px]" data-node-id="I1:20362;1096:222548">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.38px)] w-[2.493px]" data-node-id="I1:20362;1096:222549">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20362;1096:222551">
                    <div className="relative shrink-0 size-[15.578px]" data-node-id="I1:20362;0:2" data-name="vuesax/linear/wallet-2">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet7} />
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20362;1096:222558">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222559">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:222560" style={{ fontVariationSettings: '"wdth" 100' }}>{`Card & Bank account settings`}</p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222561">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222562" style={{ fontVariationSettings: '"wdth" 100' }}>
                          change cards, delete card details
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[17.7px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[403.62px] w-[242.173px]" data-node-id="I1:20362;1096:222563">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.38px)] w-[2.493px]" data-node-id="I1:20362;1096:222564">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20362;1096:222566">
                    <div className="h-[18.765px] relative shrink-0 w-[20.74px]" data-node-id="I1:20362;1096:222567" data-name="carbon:two-person-lift">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift1} />
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20362;1096:222571">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222572">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:222573" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Referrals
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222574">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222575" style={{ fontVariationSettings: '"wdth" 100' }}>
                          check no of friends and earn
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[16.99px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[456.02px] w-[242.173px]" data-node-id="I1:20362;1096:222576">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.38px)] w-[2.493px]" data-node-id="I1:20362;1096:222577">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20362;1096:222579">
                    <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;0:3" data-name="vuesax/linear/map">
                      <div className="absolute contents inset-0" data-node-id="I1:20362;0:3;1096:222581" data-name="vuesax/linear/map">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearMap} />
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20362;1096:222589">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222590">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:222591" style={{ fontVariationSettings: '"wdth" 100' }}>
                          About Us
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222592">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222593" style={{ fontVariationSettings: '"wdth" 100' }}>
                          know more about us, terms and conditions
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center left-[16.99px] pl-[8.497px] pr-[173.487px] py-[9.205px] top-[508.42px] w-[242.173px]" data-node-id="I1:20362;1096:222594">
                  <div className="-translate-y-1/2 absolute h-[4.999px] right-[8.67px] top-[calc(50%+0.3px)] w-[2.493px]" data-node-id="I1:20362;1096:222595">
                    <div className="absolute inset-[-10.62%_-21.31%]">
                      <img alt="" className="block max-w-none size-full" src={imgFrame106} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20362;1096:222597">
                    <div className="h-[16.995px] relative shrink-0 w-[18.472px]" data-node-id="I1:20362;1096:222598" data-name="ic:round-log-out">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcRoundLogOut} />
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1:20362;1096:222601">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222602">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:222603" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Log Out
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[119.67px] items-center left-[16.99px] top-[162.16px]" data-node-id="I1:20362;1096:222604">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:222605">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:222606" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Enable dark Mode
                    </p>
                  </div>
                  <div className="h-[18.411px] relative shrink-0 w-[30.493px]" data-node-id="I1:20362;1096:222607" data-name="toggle">
                    <div className="absolute bg-[#d7d7d7] cursor-pointer h-[14.959px] left-0 rounded-[9999px] top-[1.73px] w-[28.767px]" data-node-id="I1:20362;1096:222607;23:2529">
                      <div className="absolute bg-white left-[1.73px] rounded-[16px] size-[12.657px] top-[1.15px]" data-node-id="I1:20362;1096:222607;23:2530" />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] top-[555.16px] w-[276.162px]" data-node-id="I1:20362;1096:222608" data-name="Component 22">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20362;1096:222608;101:4823">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:222608;101:4824">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:222608;101:4825" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20362;1096:222608;101:4826" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse4} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222608;101:4834" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:222608;101:4835">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:222608;101:4836" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222608;101:4843" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:222608;101:4844">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:222608;101:4845" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20362;1096:222608;101:4846" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222608;101:4859" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:222608;101:4860">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:222608;101:4861" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20362;1096:222608;101:4862" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle4} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:222608;101:4868" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[238.63px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20362;1096:222608;101:4869" />
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20362;1096:238159" data-name="wallet">
                <div className="absolute content-stretch flex flex-col gap-[8.497px] h-[226.595px] items-start left-[17.7px] overflow-x-clip overflow-y-auto top-[321.48px]" data-node-id="I1:20362;1096:238160">
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238161">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238162">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238163" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Delivery fee
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238164">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238165" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238166">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ed3a3a] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238167" style={{ fontVariationSettings: '"wdth" 100' }}>
                        -N3,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238168">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238169">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238170" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Delivery fee
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238171">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238172" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238173">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ed3a3a] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238174" style={{ fontVariationSettings: '"wdth" 100' }}>
                        -N2,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238175">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238176">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238177" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Top up
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238178">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238179" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 28, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238180">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#35b369] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238181" style={{ fontVariationSettings: '"wdth" 100' }}>
                        N10,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238182">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238183">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238184" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Delivery fee
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238185">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238186" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 25, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238187">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ed3a3a] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238188" style={{ fontVariationSettings: '"wdth" 100' }}>
                        -N2,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238189">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238190">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238191" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Top up
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238192">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238193" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 25, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238194">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#35b369] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238195" style={{ fontVariationSettings: '"wdth" 100' }}>
                        N5,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238196">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238197">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238198" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Delivery fee
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238199">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238200" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 17, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238201">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ed3a3a] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238202" style={{ fontVariationSettings: '"wdth" 100' }}>
                        -N4,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238203">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238204">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238205" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Delivery fee
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238206">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238207" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 10, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238208">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ed3a3a] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238209" style={{ fontVariationSettings: '"wdth" 100' }}>
                        -N12,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238210">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238211">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238212" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Delivery fee
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238213">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238214" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238215">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ed3a3a] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238216" style={{ fontVariationSettings: '"wdth" 100' }}>
                        -N2,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238217">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238218">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238219" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Top up
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238220">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238221" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238222">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#35b369] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238223" style={{ fontVariationSettings: '"wdth" 100' }}>
                        N20,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238224">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238225">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238226" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Top up
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238227">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238228" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 6, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238229">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#35b369] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238230" style={{ fontVariationSettings: '"wdth" 100' }}>
                        N20,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238231">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238232">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238233" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Delivery fee
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238234">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238235" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 4, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238236">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ed3a3a] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238237" style={{ fontVariationSettings: '"wdth" 100' }}>
                        N15,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238238">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238239">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238240" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Top up
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238241">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238242" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 4, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238243">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#35b369] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238244" style={{ fontVariationSettings: '"wdth" 100' }}>
                        N20,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238245">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238246">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238247" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Delivery fee
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238248">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238249" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 2, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238250">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#ed3a3a] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238251" style={{ fontVariationSettings: '"wdth" 100' }}>
                        N3,000.00
                      </p>
                    </div>
                  </div>
                  <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col gap-[2.832px] items-start justify-center pl-[8.497px] pr-[173.487px] py-[2.832px] relative shrink-0 w-[242.173px]" data-node-id="I1:20362;1096:238252">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238253">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238254" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Top up
                      </p>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238255">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238256" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 2, 2022
                      </p>
                    </div>
                    <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[8.67px] top-[calc(50%-0.25px)]" data-node-id="I1:20362;1096:238257">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#35b369] text-[10px] text-right whitespace-nowrap" data-node-id="I1:20362;1096:238258" style={{ fontVariationSettings: '"wdth" 100' }}>
                        N5,000.00
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex items-start left-[17.7px] top-[290.32px]" data-node-id="I1:20362;1096:238260">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.162px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="I1:20362;1096:238261" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Transaction History
                  </p>
                </div>
                <div className="absolute bg-white h-[76.476px] left-0 overflow-clip shadow-[0px_1.416px_3.541px_0px_#00000026] top-0 w-[276.162px]" data-node-id="I1:20362;1096:238262">
                </div>
                <div className="absolute content-stretch flex gap-[71.519px] items-center left-[16.99px] top-[101.97px]" data-node-id="I1:20362;1096:238264" data-name="profilr">
                  <div className="content-stretch flex gap-[8.497px] items-center relative shrink-0" data-node-id="I1:20362;1096:238265">
                    <div className="border-[#cfcfcf] border-[0.708px] border-solid relative rounded-[9999px] shrink-0 size-[42.487px]" data-node-id="I1:20362;1096:238266">
                      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame83} />
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20362;1096:238267">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238268">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238269" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Ken Nwaeze
                        </p>
                      </div>
                      <div className="content-stretch flex gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20362;1096:238270">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238271">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238272" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Current balance:
                          </p>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238273">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238274" style={{ fontVariationSettings: '"wdth" 100' }}>
                            N10,712:00
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238275" data-name="vuesax/linear/eye-slash">
                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20362;1096:238276" data-name="vuesax/linear/eye-slash">
                      <div className="col-1 ml-0 mt-0 relative row-1 size-[9.914px]" data-node-id="I1:20362;1096:238277" data-name="eye-slash">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash6} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-[#cfcfcf] content-stretch flex flex-col items-start left-[16.99px] px-[33.989px] py-[7.081px] rounded-[6px] top-[176.32px]" data-node-id="I1:20362;1096:238285" data-name="top up">
                  <div className="content-stretch flex flex-col gap-[8.497px] items-center relative shrink-0" data-node-id="I1:20362;1096:238286">
                    <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238287" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Top Up
                    </p>
                    <div className="content-stretch flex gap-[35.405px] items-end relative shrink-0" data-node-id="I1:20362;1096:238288">
                      <div className="content-stretch flex flex-col gap-[2.832px] items-center relative shrink-0" data-node-id="I1:20362;1096:238289">
                        <div className="h-[33.989px] relative shrink-0 w-[35.001px]" data-node-id="I1:20362;1096:238290">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame103} />
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238292">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238293" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Bank
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col gap-[2.832px] items-center relative shrink-0" data-node-id="I1:20362;1096:238294">
                        <div className="relative shrink-0 size-[33.989px]" data-node-id="I1:20362;1096:238295">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame104} />
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238297">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238298" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Transfer
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col gap-[2.832px] items-center relative shrink-0" data-node-id="I1:20362;1096:238299">
                        <div className="bg-[#0a46a8] content-stretch flex flex-col items-start px-[9.914px] py-[11.33px] relative rounded-[16px] shrink-0" data-node-id="I1:20362;1096:238300">
                          <div className="h-[10.622px] relative shrink-0 w-[14.162px]" data-node-id="I1:20362;1096:238301" data-name="bi:credit-card-2-back-fill">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBiCreditCard2BackFill1} />
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20362;1096:238303">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238304" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Card
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white bottom-[-0.36px] h-[42.487px] left-[0.71px] overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] w-[276.162px]" data-node-id="I1:20362;1096:238305" data-name="Component 22">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20362;1096:238305;101:4727">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:238305;101:4728">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:238305;101:4729" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20362;1096:238305;101:4730" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse4} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238305;101:4738" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:238305;101:4739">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:238305;101:4740" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet8} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238305;101:4747" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:238305;101:4748">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:238305;101:4749" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20362;1096:238305;101:4750" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar2} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238305;101:4763" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20362;1096:238305;101:4764">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20362;1096:238305;101:4765" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20362;1096:238305;101:4766" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20362;1096:238305;101:4772" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[86.39px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20362;1096:238305;101:4773" />
                </div>
                <div className="absolute content-stretch flex gap-[87.805px] items-center left-[17.7px] top-[46.74px]" data-node-id="I1:20362;1096:238306">
                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20362;1096:238307">
                    <div className="-scale-y-100 flex-none rotate-180">
                      <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20362;1096:238308" data-name="vuesax/linear/arrow-square-right">
                          <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20362;1096:238309" data-name="arrow-square-right">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight9} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="I1:20362;1096:238313">
                    <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="I1:20362;1096:238314" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Wallet
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20363">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20364" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20365" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20366" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20368">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20369" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20369;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20369;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20369;1096:260021" data-name="Tracking Package">
                <div className="absolute content-stretch flex items-start left-[17.7px] top-[256.34px]" data-node-id="I1:20369;1096:260022">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20369;1096:260023" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Tracking Number
                  </p>
                </div>
                <div className="absolute content-stretch flex items-start left-[17.7px] top-[310.15px]" data-node-id="I1:20369;1096:260024">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260025" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Package Status
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[8.497px] items-start left-[31.86px] top-[338.48px]" data-node-id="I1:20369;1096:260026">
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20369;1096:260027">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20369;1096:260028">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260029" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Courier requested
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260030">
                      <p className="relative shrink-0" data-node-id="I1:20369;1096:260031" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20369;1096:260032" style={{ fontVariationSettings: '"wdth" 100' }}>
                        08:00am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20369;1096:260033">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20369;1096:260034">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260035" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package ready for delivery
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260036">
                      <p className="relative shrink-0" data-node-id="I1:20369;1096:260037" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20369;1096:260038" style={{ fontVariationSettings: '"wdth" 100' }}>
                        08:30am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20369;1096:260039">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20369;1096:260040">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260041" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package in transit
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260042">
                      <p className="relative shrink-0" data-node-id="I1:20369;1096:260043" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20369;1096:260044" style={{ fontVariationSettings: '"wdth" 100' }}>
                        10:30am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20369;1096:260045">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20369;1096:260046">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260047" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package delivered
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260048">
                      <p className="relative shrink-0" data-node-id="I1:20369;1096:260049" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20369;1096:260050" style={{ fontVariationSettings: '"wdth" 100' }}>
                        03:30am
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[5.665px] items-center left-[17.7px] top-[284.66px]" data-node-id="I1:20369;1096:260051">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20369;1096:260052">
                    <div className="bg-[#0a46a8] relative rounded-[12px] shrink-0 size-[13.454px]" data-node-id="I1:20369;1096:260053" data-name="vuesax/linear/sun">
                      <div className="absolute contents inset-0" data-node-id="I1:20369;1096:260053;20:8" data-name="vuesax/linear/sun">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSun1} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20369;1096:260054">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20369;1096:260055" style={{ fontVariationSettings: '"wdth" 100' }}>
                      R-7458-4567-4434-5854
                    </p>
                  </div>
                </div>
                <div className="absolute h-[111.881px] left-[16.99px] top-[338.48px] w-[9.914px]" data-node-id="I1:20369;1096:260056">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame179} />
                </div>
                <div className="absolute content-stretch flex flex-col items-center left-[16.99px] top-[494.26px]" data-node-id="I1:20369;1096:260064">
                  <div className="bg-[#0a46a8] border-[0.708px] border-solid border-white content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20369;1096:260065" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20369;1096:260066" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">View Package Info</p>
                    </div>
                  </div>
                </div>
                <div className="absolute h-[226.595px] left-0 overflow-clip top-0 w-[276.162px]" data-node-id="I1:20369;1096:260067">
                  <div className="absolute h-[255.89px] left-[-104.09px] top-[-3.69px] w-[466.034px]" data-node-id="I1:20369;1096:260068" data-name="image 1">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
                  </div>
                  <div className="absolute left-[170.95px] size-[13.724px] top-[124.4px]" data-node-id="I1:20369;1096:260071" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin4} />
                  </div>
                  <div className="absolute left-[104.05px] size-[13.724px] top-[188.44px]" data-node-id="I1:20369;1096:260072" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[115.2px] size-[13.724px] top-[191.88px]" data-node-id="I1:20369;1096:260073" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[103.77px] size-[13.724px] top-[106.1px]" data-node-id="I1:20369;1096:260074" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[-18.89px] size-[13.724px] top-[140.7px]" data-node-id="I1:20369;1096:260075" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[-64.35px] size-[13.724px] top-[48.92px]" data-node-id="I1:20369;1096:260076" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[285.6px] size-[13.724px] top-[174.72px]" data-node-id="I1:20369;1096:260077" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[292.47px] size-[13.724px] top-[150.99px]" data-node-id="I1:20369;1096:260078" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[303.9px] size-[13.724px] top-[48.92px]" data-node-id="I1:20369;1096:260079" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute h-[85.327px] left-[100.55px] top-[117.55px] w-[21.243px]" data-node-id="I1:20369;1096:260081">
                    <div className="absolute inset-[0_-1.67%_-0.41%_-1.84%]">
                      <img alt="" className="block max-w-none size-full" src={imgVector321} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] top-[555.16px] w-[276.162px]" data-node-id="I1:20369;1096:260082" data-name="Component 22">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20369;1096:260082;101:4775">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20369;1096:260082;101:4776">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20369;1096:260082;101:4777" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20369;1096:260082;101:4778" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse4} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260082;101:4786" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20369;1096:260082;101:4787">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20369;1096:260082;101:4788" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260082;101:4795" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20369;1096:260082;101:4796">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20369;1096:260082;101:4797" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20369;1096:260082;101:4798" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260082;101:4811" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20369;1096:260082;101:4812">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20369;1096:260082;101:4813" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20369;1096:260082;101:4814" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20369;1096:260082;101:4820" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[162.86px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20369;1096:260082;101:4821" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
        </div>
      </div>

      {/* Other Screens */}
      <div className="flex flex-col gap-8 items-start w-full pt-4">
        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#1f2430]/10" data-node-id="1:20340">
          <div className="flex items-center gap-3">
            <span className="font-mono-meta text-xs font-medium text-[#0a46a8] bg-[#0a46a8]/10 px-2 py-0.5 rounded">04</span>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#1f2430]" data-node-id="1:20341">
              Booking, Payment &amp; Support Screens
            </h3>
          </div>
          <span className="text-sm text-[#717784]">Package booking, rider chat, checkout &amp; notifications</span>
        </div>
        <div data-gsap="hifi-grid" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-y-[24px] gap-x-[8px] place-items-center w-full max-w-[1600px]">
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20370">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20371" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20372" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20373" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20375">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20376" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20376;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20376;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20376;1096:260021" data-name="Tracking Package">
                <div className="absolute content-stretch flex items-start left-[17.7px] top-[256.34px]" data-node-id="I1:20376;1096:260022">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20376;1096:260023" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Tracking Number
                  </p>
                </div>
                <div className="absolute content-stretch flex items-start left-[17.7px] top-[310.15px]" data-node-id="I1:20376;1096:260024">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260025" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Package Status
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[8.497px] items-start left-[31.86px] top-[338.48px]" data-node-id="I1:20376;1096:260026">
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20376;1096:260027">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20376;1096:260028">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260029" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Courier requested
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260030">
                      <p className="relative shrink-0" data-node-id="I1:20376;1096:260031" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20376;1096:260032" style={{ fontVariationSettings: '"wdth" 100' }}>
                        08:00am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20376;1096:260033">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20376;1096:260034">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260035" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package ready for delivery
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260036">
                      <p className="relative shrink-0" data-node-id="I1:20376;1096:260037" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20376;1096:260038" style={{ fontVariationSettings: '"wdth" 100' }}>
                        08:30am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20376;1096:260039">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20376;1096:260040">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260041" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package in transit
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260042">
                      <p className="relative shrink-0" data-node-id="I1:20376;1096:260043" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20376;1096:260044" style={{ fontVariationSettings: '"wdth" 100' }}>
                        10:30am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20376;1096:260045">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20376;1096:260046">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260047" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package delivered
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260048">
                      <p className="relative shrink-0" data-node-id="I1:20376;1096:260049" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20376;1096:260050" style={{ fontVariationSettings: '"wdth" 100' }}>
                        03:30am
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[5.665px] items-center left-[17.7px] top-[284.66px]" data-node-id="I1:20376;1096:260051">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20376;1096:260052">
                    <div className="bg-[#0a46a8] relative rounded-[12px] shrink-0 size-[13.454px]" data-node-id="I1:20376;1096:260053" data-name="vuesax/linear/sun">
                      <div className="absolute contents inset-0" data-node-id="I1:20376;1096:260053;20:8" data-name="vuesax/linear/sun">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSun1} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20376;1096:260054">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20376;1096:260055" style={{ fontVariationSettings: '"wdth" 100' }}>
                      R-7458-4567-4434-5854
                    </p>
                  </div>
                </div>
                <div className="absolute h-[111.881px] left-[16.99px] top-[338.48px] w-[9.914px]" data-node-id="I1:20376;1096:260056">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame179} />
                </div>
                <div className="absolute content-stretch flex flex-col items-center left-[16.99px] top-[494.26px]" data-node-id="I1:20376;1096:260064">
                  <div className="bg-[#0a46a8] border-[0.708px] border-solid border-white content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:260065" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20376;1096:260066" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">View Package Info</p>
                    </div>
                  </div>
                </div>
                <div className="absolute h-[226.595px] left-0 overflow-clip top-0 w-[276.162px]" data-node-id="I1:20376;1096:260067">
                  <div className="absolute h-[255.89px] left-[-104.09px] top-[-3.69px] w-[466.034px]" data-node-id="I1:20376;1096:260068" data-name="image 1">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
                  </div>
                  <div className="absolute left-[170.95px] size-[13.724px] top-[124.4px]" data-node-id="I1:20376;1096:260071" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin4} />
                  </div>
                  <div className="absolute left-[104.05px] size-[13.724px] top-[188.44px]" data-node-id="I1:20376;1096:260072" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[115.2px] size-[13.724px] top-[191.88px]" data-node-id="I1:20376;1096:260073" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[103.77px] size-[13.724px] top-[106.1px]" data-node-id="I1:20376;1096:260074" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[-18.89px] size-[13.724px] top-[140.7px]" data-node-id="I1:20376;1096:260075" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[-64.35px] size-[13.724px] top-[48.92px]" data-node-id="I1:20376;1096:260076" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[285.6px] size-[13.724px] top-[174.72px]" data-node-id="I1:20376;1096:260077" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[292.47px] size-[13.724px] top-[150.99px]" data-node-id="I1:20376;1096:260078" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[303.9px] size-[13.724px] top-[48.92px]" data-node-id="I1:20376;1096:260079" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute h-[85.327px] left-[100.55px] top-[117.55px] w-[21.243px]" data-node-id="I1:20376;1096:260081">
                    <div className="absolute inset-[0_-1.67%_-0.41%_-1.84%]">
                      <img alt="" className="block max-w-none size-full" src={imgVector321} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] top-[555.16px] w-[276.162px]" data-node-id="I1:20376;1096:260082" data-name="Component 22">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20376;1096:260082;101:4775">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20376;1096:260082;101:4776">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20376;1096:260082;101:4777" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20376;1096:260082;101:4778" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse4} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260082;101:4786" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20376;1096:260082;101:4787">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20376;1096:260082;101:4788" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260082;101:4795" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20376;1096:260082;101:4796">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20376;1096:260082;101:4797" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20376;1096:260082;101:4798" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260082;101:4811" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20376;1096:260082;101:4812">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20376;1096:260082;101:4813" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20376;1096:260082;101:4814" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:260082;101:4820" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[162.86px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20376;1096:260082;101:4821" />
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20376;1096:309665" data-name="Send a package">
                <div className="absolute bg-white h-[76.476px] left-0 overflow-clip shadow-[0px_1.416px_3.541px_0px_#00000026] top-0 w-[276.162px]" data-node-id="I1:20376;1096:309666">
                  <div className="absolute content-stretch flex gap-[63.73px] items-center left-[16.99px] top-[46.74px]" data-node-id="I1:20376;1096:309668">
                    <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20376;1096:309669">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20376;1096:309670" data-name="vuesax/linear/arrow-square-right">
                            <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20376;1096:309671" data-name="arrow-square-right">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight9} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20376;1096:309675">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="I1:20376;1096:309676" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[27.616px] h-[505.59px] items-start left-[16.99px] overflow-x-clip overflow-y-auto top-[82.85px]" data-node-id="I1:20376;1096:309677">
                  <div className="content-stretch flex flex-col gap-[3.541px] items-start relative shrink-0" data-node-id="I1:20376;1096:309678">
                    <div className="content-stretch flex gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20376;1096:309679">
                      <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20376;1096:309680">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame61} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309682" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Origin Details
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309683">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309684" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20376;1096:309685">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309686" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Address
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309687">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309688" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20376;1096:309689">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309690" style={{ fontVariationSettings: '"wdth" 100' }}>
                          State,Country
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309691">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309692" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20376;1096:309693">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309694" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Phone number
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309695">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309696" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20376;1096:309697">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309698" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Others
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[9.205px] items-start relative shrink-0" data-node-id="I1:20376;1096:309699">
                    <div className="content-stretch flex flex-col gap-[7.081px] items-start relative shrink-0" data-node-id="I1:20376;1096:309700">
                      <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20376;1096:309701">
                        <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20376;1096:309702">
                          <div className="h-[9.058px] relative shrink-0 w-[5.665px]" data-node-id="I1:20376;1096:309703">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame62} />
                          </div>
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309705" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Destination Details
                          </p>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309706">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309707" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20376;1096:309708">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309709" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Address
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309710">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309711" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20376;1096:309712">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309713" style={{ fontVariationSettings: '"wdth" 100' }}>
                              State,Country
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309714">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309715" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20376;1096:309716">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309717" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Phone number
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309718">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309719" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20376;1096:309720">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309721" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Others
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1:20376;1096:309722">
                        <div className="content-stretch flex gap-[4.249px] items-center relative shrink-0" data-node-id="I1:20376;1096:309723">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20376;1096:309724" data-name="vuesax/linear/add-square">
                            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20376;1096:309725" data-name="vuesax/linear/add-square">
                              <div className="col-1 ml-0 mt-0 relative row-1 size-[9.914px]" data-node-id="I1:20376;1096:309726" data-name="add-square">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAddSquare1} />
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20376;1096:309731">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309732" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Add destination
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[27.616px] items-start relative shrink-0" data-node-id="I1:20376;1096:309733">
                      <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20376;1096:309734">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20376;1096:309735">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309736" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Package Details
                          </p>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309737">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309738" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20376;1096:309739">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309740" style={{ fontVariationSettings: '"wdth" 100' }}>
                              package items
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309741">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309742" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20376;1096:309743">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309744" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Weight of item(kg)
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309745">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309746" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20376;1096:309747">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309748" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Worth of Items
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col gap-[27.616px] items-start relative shrink-0" data-node-id="I1:20376;1096:309749">
                        <div className="content-stretch flex flex-col gap-[11.33px] items-start relative shrink-0" data-node-id="I1:20376;1096:309750">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20376;1096:309751">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309752" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Select delivery type
                            </p>
                          </div>
                          <div className="content-stretch flex gap-[16.995px] items-start relative shrink-0" data-node-id="I1:20376;1096:309753">
                            <div className="bg-[#0a46a8] content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col h-[53.108px] items-start relative rounded-[6px] shrink-0 w-[112.589px]" data-node-id="I1:20376;1096:309754">
                              <div className="-translate-x-1/2 absolute content-stretch flex h-[35.405px] items-center justify-center left-[calc(50%-0.29px)] top-[9.21px] w-[67.978px]" data-node-id="I1:20376;1096:309755">
                                <div className="absolute content-stretch flex flex-col gap-[7.081px] items-center left-0 top-0" data-node-id="I1:20376;1096:309756">
                                  <div className="content-stretch flex items-start justify-center relative shrink-0" data-node-id="I1:20376;1096:309757" data-name="vuesax/linear/clock">
                                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20376;1096:309758" data-name="vuesax/linear/clock">
                                      <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20376;1096:309759" data-name="clock">
                                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock2} />
                                      </div>
                                    </div>
                                  </div>
                                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:20376;1096:309763" style={{ fontVariationSettings: '"wdth" 100' }}>
                                    Instant delivery
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col h-[53.108px] items-start relative rounded-[6px] shrink-0 w-[112.589px]" data-node-id="I1:20376;1096:309764">
                              <div className="-translate-x-1/2 absolute content-stretch flex h-[35.405px] items-center justify-center left-[calc(50%-0.29px)] top-[9.21px] w-[67.978px]" data-node-id="I1:20376;1096:309765">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[7.081px] items-center left-[calc(50%+0.36px)] top-[calc(50%+0.49px)]" data-node-id="I1:20376;1096:309766">
                                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20376;1096:309767">
                                    <div className="-scale-y-100 flex-none rotate-180">
                                      <div className="content-stretch flex flex-col gap-[0.249px] items-center relative">
                                        <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20376;1096:309768" data-name="simple-line-icons:calender">
                                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSimpleLineIconsCalender1} />
                                        </div>
                                        <div className="content-stretch flex items-start justify-center relative shrink-0" data-node-id="I1:20376;1096:309770" data-name="vuesax/linear/clock">
                                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20376;1096:309771" data-name="vuesax/linear/clock">
                                            <div className="col-1 ml-0 mt-0 relative row-1 size-[0.597px]" data-node-id="I1:20376;1096:309772" data-name="clock">
                                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock3} />
                                            </div>
                                          </div>
                                        </div>
                                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[0.398px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309776" style={{ fontVariationSettings: '"wdth" 100' }}>
                                          Schedule delivery
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20376;1096:309777" style={{ fontVariationSettings: '"wdth" 100' }}>
                                    Scheduled delivery
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="I1:20376;1096:309778">
                          <div className="bg-[#a7a7a7] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20376;1096:309779" data-name="log in">
                            <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20376;1096:309780" style={{ fontVariationSettings: '"wdth" 100' }}>
                              <p className="leading-[11.33px]">Next</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20377">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20378" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20379" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20380" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20382">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20383" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20383;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20383;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20383;1096:260021" data-name="Tracking Package">
                <div className="absolute content-stretch flex items-start left-[17.7px] top-[256.34px]" data-node-id="I1:20383;1096:260022">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20383;1096:260023" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Tracking Number
                  </p>
                </div>
                <div className="absolute content-stretch flex items-start left-[17.7px] top-[310.15px]" data-node-id="I1:20383;1096:260024">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260025" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Package Status
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[8.497px] items-start left-[31.86px] top-[338.48px]" data-node-id="I1:20383;1096:260026">
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20383;1096:260027">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:260028">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260029" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Courier requested
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260030">
                      <p className="relative shrink-0" data-node-id="I1:20383;1096:260031" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20383;1096:260032" style={{ fontVariationSettings: '"wdth" 100' }}>
                        08:00am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20383;1096:260033">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:260034">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260035" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package ready for delivery
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260036">
                      <p className="relative shrink-0" data-node-id="I1:20383;1096:260037" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20383;1096:260038" style={{ fontVariationSettings: '"wdth" 100' }}>
                        08:30am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20383;1096:260039">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:260040">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260041" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package in transit
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260042">
                      <p className="relative shrink-0" data-node-id="I1:20383;1096:260043" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20383;1096:260044" style={{ fontVariationSettings: '"wdth" 100' }}>
                        10:30am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20383;1096:260045">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:260046">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260047" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package delivered
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260048">
                      <p className="relative shrink-0" data-node-id="I1:20383;1096:260049" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20383;1096:260050" style={{ fontVariationSettings: '"wdth" 100' }}>
                        03:30am
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[5.665px] items-center left-[17.7px] top-[284.66px]" data-node-id="I1:20383;1096:260051">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:260052">
                    <div className="bg-[#0a46a8] relative rounded-[12px] shrink-0 size-[13.454px]" data-node-id="I1:20383;1096:260053" data-name="vuesax/linear/sun">
                      <div className="absolute contents inset-0" data-node-id="I1:20383;1096:260053;20:8" data-name="vuesax/linear/sun">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSun1} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:260054">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20383;1096:260055" style={{ fontVariationSettings: '"wdth" 100' }}>
                      R-7458-4567-4434-5854
                    </p>
                  </div>
                </div>
                <div className="absolute h-[111.881px] left-[16.99px] top-[338.48px] w-[9.914px]" data-node-id="I1:20383;1096:260056">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame179} />
                </div>
                <div className="absolute content-stretch flex flex-col items-center left-[16.99px] top-[494.26px]" data-node-id="I1:20383;1096:260064">
                  <div className="bg-[#0a46a8] border-[0.708px] border-solid border-white content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:260065" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20383;1096:260066" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">View Package Info</p>
                    </div>
                  </div>
                </div>
                <div className="absolute h-[226.595px] left-0 overflow-clip top-0 w-[276.162px]" data-node-id="I1:20383;1096:260067">
                  <div className="absolute h-[255.89px] left-[-104.09px] top-[-3.69px] w-[466.034px]" data-node-id="I1:20383;1096:260068" data-name="image 1">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
                  </div>
                  <div className="absolute left-[170.95px] size-[13.724px] top-[124.4px]" data-node-id="I1:20383;1096:260071" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin4} />
                  </div>
                  <div className="absolute left-[104.05px] size-[13.724px] top-[188.44px]" data-node-id="I1:20383;1096:260072" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[115.2px] size-[13.724px] top-[191.88px]" data-node-id="I1:20383;1096:260073" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[103.77px] size-[13.724px] top-[106.1px]" data-node-id="I1:20383;1096:260074" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[-18.89px] size-[13.724px] top-[140.7px]" data-node-id="I1:20383;1096:260075" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[-64.35px] size-[13.724px] top-[48.92px]" data-node-id="I1:20383;1096:260076" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[285.6px] size-[13.724px] top-[174.72px]" data-node-id="I1:20383;1096:260077" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[292.47px] size-[13.724px] top-[150.99px]" data-node-id="I1:20383;1096:260078" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[303.9px] size-[13.724px] top-[48.92px]" data-node-id="I1:20383;1096:260079" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute h-[85.327px] left-[100.55px] top-[117.55px] w-[21.243px]" data-node-id="I1:20383;1096:260081">
                    <div className="absolute inset-[0_-1.67%_-0.41%_-1.84%]">
                      <img alt="" className="block max-w-none size-full" src={imgVector321} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] top-[555.16px] w-[276.162px]" data-node-id="I1:20383;1096:260082" data-name="Component 22">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20383;1096:260082;101:4775">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20383;1096:260082;101:4776">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20383;1096:260082;101:4777" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20383;1096:260082;101:4778" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse4} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260082;101:4786" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20383;1096:260082;101:4787">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20383;1096:260082;101:4788" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260082;101:4795" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20383;1096:260082;101:4796">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20383;1096:260082;101:4797" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20383;1096:260082;101:4798" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260082;101:4811" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20383;1096:260082;101:4812">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20383;1096:260082;101:4813" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20383;1096:260082;101:4814" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:260082;101:4820" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[162.86px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20383;1096:260082;101:4821" />
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20383;1096:309665" data-name="Send a package">
                <div className="absolute bg-white h-[76.476px] left-0 overflow-clip shadow-[0px_1.416px_3.541px_0px_#00000026] top-0 w-[276.162px]" data-node-id="I1:20383;1096:309666">
                  <div className="absolute content-stretch flex gap-[63.73px] items-center left-[16.99px] top-[46.74px]" data-node-id="I1:20383;1096:309668">
                    <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20383;1096:309669">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20383;1096:309670" data-name="vuesax/linear/arrow-square-right">
                            <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20383;1096:309671" data-name="arrow-square-right">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight9} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:309675">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="I1:20383;1096:309676" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[27.616px] h-[505.59px] items-start left-[16.99px] overflow-x-clip overflow-y-auto top-[82.85px]" data-node-id="I1:20383;1096:309677">
                  <div className="content-stretch flex flex-col gap-[3.541px] items-start relative shrink-0" data-node-id="I1:20383;1096:309678">
                    <div className="content-stretch flex gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20383;1096:309679">
                      <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20383;1096:309680">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame61} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309682" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Origin Details
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309683">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309684" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20383;1096:309685">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309686" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Address
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309687">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309688" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20383;1096:309689">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309690" style={{ fontVariationSettings: '"wdth" 100' }}>
                          State,Country
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309691">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309692" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20383;1096:309693">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309694" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Phone number
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309695">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309696" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20383;1096:309697">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309698" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Others
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[9.205px] items-start relative shrink-0" data-node-id="I1:20383;1096:309699">
                    <div className="content-stretch flex flex-col gap-[7.081px] items-start relative shrink-0" data-node-id="I1:20383;1096:309700">
                      <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20383;1096:309701">
                        <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20383;1096:309702">
                          <div className="h-[9.058px] relative shrink-0 w-[5.665px]" data-node-id="I1:20383;1096:309703">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame62} />
                          </div>
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309705" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Destination Details
                          </p>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309706">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309707" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20383;1096:309708">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309709" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Address
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309710">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309711" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20383;1096:309712">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309713" style={{ fontVariationSettings: '"wdth" 100' }}>
                              State,Country
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309714">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309715" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20383;1096:309716">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309717" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Phone number
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309718">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309719" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20383;1096:309720">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309721" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Others
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1:20383;1096:309722">
                        <div className="content-stretch flex gap-[4.249px] items-center relative shrink-0" data-node-id="I1:20383;1096:309723">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:309724" data-name="vuesax/linear/add-square">
                            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20383;1096:309725" data-name="vuesax/linear/add-square">
                              <div className="col-1 ml-0 mt-0 relative row-1 size-[9.914px]" data-node-id="I1:20383;1096:309726" data-name="add-square">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAddSquare1} />
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:309731">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309732" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Add destination
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[27.616px] items-start relative shrink-0" data-node-id="I1:20383;1096:309733">
                      <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20383;1096:309734">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:309735">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309736" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Package Details
                          </p>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309737">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309738" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20383;1096:309739">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309740" style={{ fontVariationSettings: '"wdth" 100' }}>
                              package items
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309741">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309742" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20383;1096:309743">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309744" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Weight of item(kg)
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309745">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309746" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20383;1096:309747">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309748" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Worth of Items
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col gap-[27.616px] items-start relative shrink-0" data-node-id="I1:20383;1096:309749">
                        <div className="content-stretch flex flex-col gap-[11.33px] items-start relative shrink-0" data-node-id="I1:20383;1096:309750">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:309751">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309752" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Select delivery type
                            </p>
                          </div>
                          <div className="content-stretch flex gap-[16.995px] items-start relative shrink-0" data-node-id="I1:20383;1096:309753">
                            <div className="bg-[#0a46a8] content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col h-[53.108px] items-start relative rounded-[6px] shrink-0 w-[112.589px]" data-node-id="I1:20383;1096:309754">
                              <div className="-translate-x-1/2 absolute content-stretch flex h-[35.405px] items-center justify-center left-[calc(50%-0.29px)] top-[9.21px] w-[67.978px]" data-node-id="I1:20383;1096:309755">
                                <div className="absolute content-stretch flex flex-col gap-[7.081px] items-center left-0 top-0" data-node-id="I1:20383;1096:309756">
                                  <div className="content-stretch flex items-start justify-center relative shrink-0" data-node-id="I1:20383;1096:309757" data-name="vuesax/linear/clock">
                                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20383;1096:309758" data-name="vuesax/linear/clock">
                                      <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20383;1096:309759" data-name="clock">
                                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock2} />
                                      </div>
                                    </div>
                                  </div>
                                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:20383;1096:309763" style={{ fontVariationSettings: '"wdth" 100' }}>
                                    Instant delivery
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col h-[53.108px] items-start relative rounded-[6px] shrink-0 w-[112.589px]" data-node-id="I1:20383;1096:309764">
                              <div className="-translate-x-1/2 absolute content-stretch flex h-[35.405px] items-center justify-center left-[calc(50%-0.29px)] top-[9.21px] w-[67.978px]" data-node-id="I1:20383;1096:309765">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[7.081px] items-center left-[calc(50%+0.36px)] top-[calc(50%+0.49px)]" data-node-id="I1:20383;1096:309766">
                                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20383;1096:309767">
                                    <div className="-scale-y-100 flex-none rotate-180">
                                      <div className="content-stretch flex flex-col gap-[0.249px] items-center relative">
                                        <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20383;1096:309768" data-name="simple-line-icons:calender">
                                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSimpleLineIconsCalender1} />
                                        </div>
                                        <div className="content-stretch flex items-start justify-center relative shrink-0" data-node-id="I1:20383;1096:309770" data-name="vuesax/linear/clock">
                                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20383;1096:309771" data-name="vuesax/linear/clock">
                                            <div className="col-1 ml-0 mt-0 relative row-1 size-[0.597px]" data-node-id="I1:20383;1096:309772" data-name="clock">
                                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock3} />
                                            </div>
                                          </div>
                                        </div>
                                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[0.398px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309776" style={{ fontVariationSettings: '"wdth" 100' }}>
                                          Schedule delivery
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:309777" style={{ fontVariationSettings: '"wdth" 100' }}>
                                    Scheduled delivery
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="I1:20383;1096:309778">
                          <div className="bg-[#a7a7a7] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:309779" data-name="log in">
                            <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20383;1096:309780" style={{ fontVariationSettings: '"wdth" 100' }}>
                              <p className="leading-[11.33px]">Next</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20383;1096:317195" data-name="Transaction successful">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[44.61px] top-[255.63px]" data-node-id="I1:20383;1096:317197">
                  <div className="content-stretch flex h-[16.995px] items-start relative shrink-0 w-[178.443px]" data-node-id="I1:20383;1096:317198" />
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20383;1096:317200">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:317201" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Your rider is on the way to your destination
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[0] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20383;1096:317202" style={{ fontVariationSettings: '"wdth" 100' }}>
                    <span className="leading-[11.33px] text-[10px]" style={{ fontVariationSettings: '"wdth" 100' }}>{`Tracking Number `}</span>
                    <span className="leading-[11.33px] text-[#0a46a8] text-[10px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      R-7458-4567-4434-5854
                    </span>
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[406.45px]" data-node-id="I1:20383;1096:317203">
                  <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="I1:20383;1096:317204">
                    <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:317205" data-name="log in">
                      <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20383;1096:317206" style={{ fontVariationSettings: '"wdth" 100' }}>
                        <p className="leading-[11.33px]">Track my item</p>
                      </div>
                    </div>
                  </div>
                  <div className="border-[#0a46a8] border-[0.708px] border-solid content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20383;1096:317207" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[#0a46a8] text-[12px] text-center whitespace-nowrap" data-node-id="I1:20383;1096:317208" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Go back to homepage</p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-[calc(25%+27.58px)] size-[84.265px] top-[101.97px]" data-node-id="I1:20383;1096:317209" data-name="Component 21">
                  <div className="absolute contents inset-0" data-node-id="I1:20383;1096:317209;51:1383">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" height="84.265" src={imgGroup47638} width="84.265" />
                    <div className="absolute inset-[88.33%_44.33%_0_44%]" data-node-id="I1:20383;1096:317209;51:1385">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse31} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20384">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20385" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20386" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20387" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20389">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20390" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20390;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20390;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20390;1096:260021" data-name="Tracking Package">
                <div className="absolute content-stretch flex items-start left-[17.7px] top-[256.34px]" data-node-id="I1:20390;1096:260022">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20390;1096:260023" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Tracking Number
                  </p>
                </div>
                <div className="absolute content-stretch flex items-start left-[17.7px] top-[310.15px]" data-node-id="I1:20390;1096:260024">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260025" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Package Status
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[8.497px] items-start left-[31.86px] top-[338.48px]" data-node-id="I1:20390;1096:260026">
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20390;1096:260027">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:260028">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260029" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Courier requested
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260030">
                      <p className="relative shrink-0" data-node-id="I1:20390;1096:260031" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20390;1096:260032" style={{ fontVariationSettings: '"wdth" 100' }}>
                        08:00am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20390;1096:260033">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:260034">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260035" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package ready for delivery
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260036">
                      <p className="relative shrink-0" data-node-id="I1:20390;1096:260037" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20390;1096:260038" style={{ fontVariationSettings: '"wdth" 100' }}>
                        08:30am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20390;1096:260039">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:260040">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260041" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package in transit
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260042">
                      <p className="relative shrink-0" data-node-id="I1:20390;1096:260043" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20390;1096:260044" style={{ fontVariationSettings: '"wdth" 100' }}>
                        10:30am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20390;1096:260045">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:260046">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260047" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package delivered
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260048">
                      <p className="relative shrink-0" data-node-id="I1:20390;1096:260049" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20390;1096:260050" style={{ fontVariationSettings: '"wdth" 100' }}>
                        03:30am
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[5.665px] items-center left-[17.7px] top-[284.66px]" data-node-id="I1:20390;1096:260051">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:260052">
                    <div className="bg-[#0a46a8] relative rounded-[12px] shrink-0 size-[13.454px]" data-node-id="I1:20390;1096:260053" data-name="vuesax/linear/sun">
                      <div className="absolute contents inset-0" data-node-id="I1:20390;1096:260053;20:8" data-name="vuesax/linear/sun">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSun1} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:260054">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20390;1096:260055" style={{ fontVariationSettings: '"wdth" 100' }}>
                      R-7458-4567-4434-5854
                    </p>
                  </div>
                </div>
                <div className="absolute h-[111.881px] left-[16.99px] top-[338.48px] w-[9.914px]" data-node-id="I1:20390;1096:260056">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame179} />
                </div>
                <div className="absolute content-stretch flex flex-col items-center left-[16.99px] top-[494.26px]" data-node-id="I1:20390;1096:260064">
                  <div className="bg-[#0a46a8] border-[0.708px] border-solid border-white content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:260065" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20390;1096:260066" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">View Package Info</p>
                    </div>
                  </div>
                </div>
                <div className="absolute h-[226.595px] left-0 overflow-clip top-0 w-[276.162px]" data-node-id="I1:20390;1096:260067">
                  <div className="absolute h-[255.89px] left-[-104.09px] top-[-3.69px] w-[466.034px]" data-node-id="I1:20390;1096:260068" data-name="image 1">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
                  </div>
                  <div className="absolute left-[170.95px] size-[13.724px] top-[124.4px]" data-node-id="I1:20390;1096:260071" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin4} />
                  </div>
                  <div className="absolute left-[104.05px] size-[13.724px] top-[188.44px]" data-node-id="I1:20390;1096:260072" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[115.2px] size-[13.724px] top-[191.88px]" data-node-id="I1:20390;1096:260073" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[103.77px] size-[13.724px] top-[106.1px]" data-node-id="I1:20390;1096:260074" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[-18.89px] size-[13.724px] top-[140.7px]" data-node-id="I1:20390;1096:260075" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[-64.35px] size-[13.724px] top-[48.92px]" data-node-id="I1:20390;1096:260076" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[285.6px] size-[13.724px] top-[174.72px]" data-node-id="I1:20390;1096:260077" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[292.47px] size-[13.724px] top-[150.99px]" data-node-id="I1:20390;1096:260078" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[303.9px] size-[13.724px] top-[48.92px]" data-node-id="I1:20390;1096:260079" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute h-[85.327px] left-[100.55px] top-[117.55px] w-[21.243px]" data-node-id="I1:20390;1096:260081">
                    <div className="absolute inset-[0_-1.67%_-0.41%_-1.84%]">
                      <img alt="" className="block max-w-none size-full" src={imgVector321} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] top-[555.16px] w-[276.162px]" data-node-id="I1:20390;1096:260082" data-name="Component 22">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20390;1096:260082;101:4775">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20390;1096:260082;101:4776">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20390;1096:260082;101:4777" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20390;1096:260082;101:4778" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse4} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260082;101:4786" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20390;1096:260082;101:4787">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20390;1096:260082;101:4788" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260082;101:4795" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20390;1096:260082;101:4796">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20390;1096:260082;101:4797" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20390;1096:260082;101:4798" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260082;101:4811" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20390;1096:260082;101:4812">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20390;1096:260082;101:4813" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20390;1096:260082;101:4814" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:260082;101:4820" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[162.86px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20390;1096:260082;101:4821" />
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20390;1096:309665" data-name="Send a package">
                <div className="absolute bg-white h-[76.476px] left-0 overflow-clip shadow-[0px_1.416px_3.541px_0px_#00000026] top-0 w-[276.162px]" data-node-id="I1:20390;1096:309666">
                  <div className="absolute content-stretch flex gap-[63.73px] items-center left-[16.99px] top-[46.74px]" data-node-id="I1:20390;1096:309668">
                    <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20390;1096:309669">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20390;1096:309670" data-name="vuesax/linear/arrow-square-right">
                            <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20390;1096:309671" data-name="arrow-square-right">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight9} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:309675">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="I1:20390;1096:309676" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[27.616px] h-[505.59px] items-start left-[16.99px] overflow-x-clip overflow-y-auto top-[82.85px]" data-node-id="I1:20390;1096:309677">
                  <div className="content-stretch flex flex-col gap-[3.541px] items-start relative shrink-0" data-node-id="I1:20390;1096:309678">
                    <div className="content-stretch flex gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20390;1096:309679">
                      <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20390;1096:309680">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame61} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309682" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Origin Details
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309683">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309684" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20390;1096:309685">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309686" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Address
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309687">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309688" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20390;1096:309689">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309690" style={{ fontVariationSettings: '"wdth" 100' }}>
                          State,Country
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309691">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309692" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20390;1096:309693">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309694" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Phone number
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309695">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309696" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20390;1096:309697">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309698" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Others
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[9.205px] items-start relative shrink-0" data-node-id="I1:20390;1096:309699">
                    <div className="content-stretch flex flex-col gap-[7.081px] items-start relative shrink-0" data-node-id="I1:20390;1096:309700">
                      <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20390;1096:309701">
                        <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20390;1096:309702">
                          <div className="h-[9.058px] relative shrink-0 w-[5.665px]" data-node-id="I1:20390;1096:309703">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame62} />
                          </div>
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309705" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Destination Details
                          </p>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309706">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309707" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20390;1096:309708">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309709" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Address
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309710">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309711" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20390;1096:309712">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309713" style={{ fontVariationSettings: '"wdth" 100' }}>
                              State,Country
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309714">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309715" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20390;1096:309716">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309717" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Phone number
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309718">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309719" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20390;1096:309720">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309721" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Others
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1:20390;1096:309722">
                        <div className="content-stretch flex gap-[4.249px] items-center relative shrink-0" data-node-id="I1:20390;1096:309723">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:309724" data-name="vuesax/linear/add-square">
                            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20390;1096:309725" data-name="vuesax/linear/add-square">
                              <div className="col-1 ml-0 mt-0 relative row-1 size-[9.914px]" data-node-id="I1:20390;1096:309726" data-name="add-square">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAddSquare1} />
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:309731">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309732" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Add destination
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[27.616px] items-start relative shrink-0" data-node-id="I1:20390;1096:309733">
                      <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20390;1096:309734">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:309735">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309736" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Package Details
                          </p>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309737">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309738" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20390;1096:309739">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309740" style={{ fontVariationSettings: '"wdth" 100' }}>
                              package items
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309741">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309742" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20390;1096:309743">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309744" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Weight of item(kg)
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309745">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309746" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20390;1096:309747">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309748" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Worth of Items
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col gap-[27.616px] items-start relative shrink-0" data-node-id="I1:20390;1096:309749">
                        <div className="content-stretch flex flex-col gap-[11.33px] items-start relative shrink-0" data-node-id="I1:20390;1096:309750">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:309751">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309752" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Select delivery type
                            </p>
                          </div>
                          <div className="content-stretch flex gap-[16.995px] items-start relative shrink-0" data-node-id="I1:20390;1096:309753">
                            <div className="bg-[#0a46a8] content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col h-[53.108px] items-start relative rounded-[6px] shrink-0 w-[112.589px]" data-node-id="I1:20390;1096:309754">
                              <div className="-translate-x-1/2 absolute content-stretch flex h-[35.405px] items-center justify-center left-[calc(50%-0.29px)] top-[9.21px] w-[67.978px]" data-node-id="I1:20390;1096:309755">
                                <div className="absolute content-stretch flex flex-col gap-[7.081px] items-center left-0 top-0" data-node-id="I1:20390;1096:309756">
                                  <div className="content-stretch flex items-start justify-center relative shrink-0" data-node-id="I1:20390;1096:309757" data-name="vuesax/linear/clock">
                                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20390;1096:309758" data-name="vuesax/linear/clock">
                                      <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20390;1096:309759" data-name="clock">
                                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock2} />
                                      </div>
                                    </div>
                                  </div>
                                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:20390;1096:309763" style={{ fontVariationSettings: '"wdth" 100' }}>
                                    Instant delivery
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col h-[53.108px] items-start relative rounded-[6px] shrink-0 w-[112.589px]" data-node-id="I1:20390;1096:309764">
                              <div className="-translate-x-1/2 absolute content-stretch flex h-[35.405px] items-center justify-center left-[calc(50%-0.29px)] top-[9.21px] w-[67.978px]" data-node-id="I1:20390;1096:309765">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[7.081px] items-center left-[calc(50%+0.36px)] top-[calc(50%+0.49px)]" data-node-id="I1:20390;1096:309766">
                                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20390;1096:309767">
                                    <div className="-scale-y-100 flex-none rotate-180">
                                      <div className="content-stretch flex flex-col gap-[0.249px] items-center relative">
                                        <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20390;1096:309768" data-name="simple-line-icons:calender">
                                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSimpleLineIconsCalender1} />
                                        </div>
                                        <div className="content-stretch flex items-start justify-center relative shrink-0" data-node-id="I1:20390;1096:309770" data-name="vuesax/linear/clock">
                                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20390;1096:309771" data-name="vuesax/linear/clock">
                                            <div className="col-1 ml-0 mt-0 relative row-1 size-[0.597px]" data-node-id="I1:20390;1096:309772" data-name="clock">
                                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock3} />
                                            </div>
                                          </div>
                                        </div>
                                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[0.398px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309776" style={{ fontVariationSettings: '"wdth" 100' }}>
                                          Schedule delivery
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:309777" style={{ fontVariationSettings: '"wdth" 100' }}>
                                    Scheduled delivery
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="I1:20390;1096:309778">
                          <div className="bg-[#a7a7a7] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:309779" data-name="log in">
                            <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20390;1096:309780" style={{ fontVariationSettings: '"wdth" 100' }}>
                              <p className="leading-[11.33px]">Next</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20390;1096:317195" data-name="Transaction successful">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[44.61px] top-[255.63px]" data-node-id="I1:20390;1096:317197">
                  <div className="content-stretch flex h-[16.995px] items-start relative shrink-0 w-[178.443px]" data-node-id="I1:20390;1096:317198" />
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:317200">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:317201" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Your rider is on the way to your destination
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[0] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:317202" style={{ fontVariationSettings: '"wdth" 100' }}>
                    <span className="leading-[11.33px] text-[10px]" style={{ fontVariationSettings: '"wdth" 100' }}>{`Tracking Number `}</span>
                    <span className="leading-[11.33px] text-[#0a46a8] text-[10px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      R-7458-4567-4434-5854
                    </span>
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[406.45px]" data-node-id="I1:20390;1096:317203">
                  <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="I1:20390;1096:317204">
                    <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:317205" data-name="log in">
                      <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20390;1096:317206" style={{ fontVariationSettings: '"wdth" 100' }}>
                        <p className="leading-[11.33px]">Track my item</p>
                      </div>
                    </div>
                  </div>
                  <div className="border-[#0a46a8] border-[0.708px] border-solid content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:317207" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[#0a46a8] text-[12px] text-center whitespace-nowrap" data-node-id="I1:20390;1096:317208" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Go back to homepage</p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-[calc(25%+27.58px)] size-[84.265px] top-[101.97px]" data-node-id="I1:20390;1096:317209" data-name="Component 21">
                  <div className="absolute contents inset-0" data-node-id="I1:20390;1096:317209;51:1383">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" height="84.265" src={imgGroup47638} width="84.265" />
                    <div className="absolute inset-[88.33%_44.33%_0_44%]" data-node-id="I1:20390;1096:317209;51:1385">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse31} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20390;1096:325780" data-name="Delivery successful">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] h-[11.33px] items-center left-[44.61px] top-[255.63px] w-[184.816px]" data-node-id="I1:20390;1096:325782" />
                <div className="absolute content-stretch flex items-start left-[calc(25%+40.32px)] top-[341.31px]" data-node-id="I1:20390;1096:325787">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20390;1096:325788" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Rate Rider
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col items-center left-[16.99px] top-[490.72px]" data-node-id="I1:20390;1096:325789">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20390;1096:325790" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20390;1096:325791" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Done</p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[11.33px] items-start left-[calc(25%+9.87px)] top-[363.97px]" data-node-id="I1:20390;1096:325792">
                  <div className="h-[11.618px] relative shrink-0 w-[12.173px]" data-node-id="I1:20390;1096:325793">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame130} />
                  </div>
                  <div className="h-[11.618px] relative shrink-0 w-[12.173px]" data-node-id="I1:20390;1096:325795">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame130} />
                  </div>
                  <div className="h-[11.618px] relative shrink-0 w-[12.173px]" data-node-id="I1:20390;1096:325797">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame130} />
                  </div>
                  <div className="h-[11.618px] relative shrink-0 w-[12.173px]" data-node-id="I1:20390;1096:325799">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame130} />
                  </div>
                  <div className="h-[11.618px] relative shrink-0 w-[12.173px]" data-node-id="I1:20390;1096:325801">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame130} />
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start justify-center left-[16.29px] pl-[8.497px] pr-[173.487px] py-[12.038px] top-[401.5px] w-[242.173px]" data-node-id="I1:20390;1096:325803">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20390;1096:325804">
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20390;1096:325805" data-name="ic:baseline-feedback">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcBaselineFeedback1} />
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[19.83px] text-[#717784] text-[10px] top-0 whitespace-nowrap" data-node-id="I1:20390;1096:325807" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Add feedback
                    </p>
                  </div>
                </div>
                <div className="absolute left-[calc(25%+27.58px)] size-[84.265px] top-[101.97px]" data-node-id="I1:20390;1096:325808" data-name="Component 21">
                  <div className="absolute contents inset-0" data-node-id="I1:20390;1096:325808;51:1383">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" height="84.265" src={imgGroup47638} width="84.265" />
                    <div className="absolute inset-[88.33%_44.33%_0_44%]" data-node-id="I1:20390;1096:325808;51:1385">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse31} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20391">
        <div className="col-1 h-[110.422px] ml-0 mt-[554.91px] relative row-1 w-[393.165px]" data-node-id="1:20392" data-name="тень">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img} />
        </div>
        <div className="col-1 h-[609.343px] ml-[36.39px] mt-0 relative row-1 w-[304.205px]" data-node-id="1:20393" data-name="image 5.1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage51} />
        </div>
        <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[55.68px] mt-[17.11px] place-items-start relative row-1" data-node-id="1:20394" data-name="Mask Group">
          <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-node-id="1:20396">
            <div className="bg-white col-1 h-[574.984px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0.002px] mask-size-[265.541px_574.982px] ml-0 mt-0 overflow-clip relative row-1 w-[265.541px]" data-node-id="1:20397" style={{ maskImage: `url("${imgX}")` }} data-name="X">
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20397;42:3970" data-name="Mask Group">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgMaskGroup} />
                </div>
              </div>
              <div className="absolute h-[574.984px] left-0 top-0 w-[265.541px]" data-node-id="I1:20397;39:566" data-name="блик" />
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20397;1096:260021" data-name="Tracking Package">
                <div className="absolute content-stretch flex items-start left-[17.7px] top-[256.34px]" data-node-id="I1:20397;1096:260022">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="I1:20397;1096:260023" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Tracking Number
                  </p>
                </div>
                <div className="absolute content-stretch flex items-start left-[17.7px] top-[310.15px]" data-node-id="I1:20397;1096:260024">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260025" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Package Status
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[8.497px] items-start left-[31.86px] top-[338.48px]" data-node-id="I1:20397;1096:260026">
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20397;1096:260027">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:260028">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260029" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Courier requested
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260030">
                      <p className="relative shrink-0" data-node-id="I1:20397;1096:260031" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20397;1096:260032" style={{ fontVariationSettings: '"wdth" 100' }}>
                        08:00am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20397;1096:260033">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:260034">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260035" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package ready for delivery
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260036">
                      <p className="relative shrink-0" data-node-id="I1:20397;1096:260037" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20397;1096:260038" style={{ fontVariationSettings: '"wdth" 100' }}>
                        08:30am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20397;1096:260039">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:260040">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260041" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package in transit
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260042">
                      <p className="relative shrink-0" data-node-id="I1:20397;1096:260043" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20397;1096:260044" style={{ fontVariationSettings: '"wdth" 100' }}>
                        10:30am
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20397;1096:260045">
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:260046">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260047" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package delivered
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[4.957px] items-start leading-[11.33px] relative shrink-0 text-[#ebbc2e] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260048">
                      <p className="relative shrink-0" data-node-id="I1:20397;1096:260049" style={{ fontVariationSettings: '"wdth" 100' }}>
                        July 7 2022
                      </p>
                      <p className="relative shrink-0" data-node-id="I1:20397;1096:260050" style={{ fontVariationSettings: '"wdth" 100' }}>
                        03:30am
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[5.665px] items-center left-[17.7px] top-[284.66px]" data-node-id="I1:20397;1096:260051">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:260052">
                    <div className="bg-[#0a46a8] relative rounded-[12px] shrink-0 size-[13.454px]" data-node-id="I1:20397;1096:260053" data-name="vuesax/linear/sun">
                      <div className="absolute contents inset-0" data-node-id="I1:20397;1096:260053;20:8" data-name="vuesax/linear/sun">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSun1} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:260054">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.162px] relative shrink-0 text-[#0a46a8] text-[12px] whitespace-nowrap" data-node-id="I1:20397;1096:260055" style={{ fontVariationSettings: '"wdth" 100' }}>
                      R-7458-4567-4434-5854
                    </p>
                  </div>
                </div>
                <div className="absolute h-[111.881px] left-[16.99px] top-[338.48px] w-[9.914px]" data-node-id="I1:20397;1096:260056">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame179} />
                </div>
                <div className="absolute content-stretch flex flex-col items-center left-[16.99px] top-[494.26px]" data-node-id="I1:20397;1096:260064">
                  <div className="bg-[#0a46a8] border-[0.708px] border-solid border-white content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:260065" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20397;1096:260066" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">View Package Info</p>
                    </div>
                  </div>
                </div>
                <div className="absolute h-[226.595px] left-0 overflow-clip top-0 w-[276.162px]" data-node-id="I1:20397;1096:260067">
                  <div className="absolute h-[255.89px] left-[-104.09px] top-[-3.69px] w-[466.034px]" data-node-id="I1:20397;1096:260068" data-name="image 1">
                    <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
                  </div>
                  <div className="absolute left-[170.95px] size-[13.724px] top-[124.4px]" data-node-id="I1:20397;1096:260071" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin4} />
                  </div>
                  <div className="absolute left-[104.05px] size-[13.724px] top-[188.44px]" data-node-id="I1:20397;1096:260072" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[115.2px] size-[13.724px] top-[191.88px]" data-node-id="I1:20397;1096:260073" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[103.77px] size-[13.724px] top-[106.1px]" data-node-id="I1:20397;1096:260074" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[-18.89px] size-[13.724px] top-[140.7px]" data-node-id="I1:20397;1096:260075" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[-64.35px] size-[13.724px] top-[48.92px]" data-node-id="I1:20397;1096:260076" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[285.6px] size-[13.724px] top-[174.72px]" data-node-id="I1:20397;1096:260077" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[292.47px] size-[13.724px] top-[150.99px]" data-node-id="I1:20397;1096:260078" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute left-[303.9px] size-[13.724px] top-[48.92px]" data-node-id="I1:20397;1096:260079" data-name="Icons / Pin">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin} />
                  </div>
                  <div className="absolute h-[85.327px] left-[100.55px] top-[117.55px] w-[21.243px]" data-node-id="I1:20397;1096:260081">
                    <div className="absolute inset-[0_-1.67%_-0.41%_-1.84%]">
                      <img alt="" className="block max-w-none size-full" src={imgVector321} />
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white h-[42.487px] left-0 overflow-clip shadow-[0px_-2.832px_7.081px_0px_#0000000d] top-[555.16px] w-[276.162px]" data-node-id="I1:20397;1096:260082" data-name="Component 22">
                  <div className="absolute content-stretch flex gap-[53.108px] items-center left-[11.33px] top-[7.08px]" data-node-id="I1:20397;1096:260082;101:4775">
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20397;1096:260082;101:4776">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20397;1096:260082;101:4777" data-name="vuesax/linear/house-2">
                        <div className="absolute contents inset-0" data-node-id="I1:20397;1096:260082;101:4778" data-name="vuesax/linear/house-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearHouse4} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260082;101:4786" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Home
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20397;1096:260082;101:4787">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20397;1096:260082;101:4788" data-name="vuesax/linear/wallet-3">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet6} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260082;101:4795" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Wallet
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20397;1096:260082;101:4796">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20397;1096:260082;101:4797" data-name="vuesax/linear/smart-car">
                        <div className="absolute contents inset-0" data-node-id="I1:20397;1096:260082;101:4798" data-name="vuesax/linear/smart-car">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSmartCar3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260082;101:4811" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Track
                      </p>
                    </div>
                    <div className="content-stretch flex flex-col gap-[2.124px] items-center relative shrink-0" data-node-id="I1:20397;1096:260082;101:4812">
                      <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20397;1096:260082;101:4813" data-name="vuesax/linear/profile-circle">
                        <div className="absolute contents inset-0" data-node-id="I1:20397;1096:260082;101:4814" data-name="vuesax/linear/profile-circle">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearProfileCircle3} />
                        </div>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[normal] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:260082;101:4820" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Profile
                      </p>
                    </div>
                  </div>
                  <div className="absolute bg-[#0a46a8] h-[1.416px] left-[162.86px] rounded-[16px] shadow-[0px_0.708px_1.416px_0px_#0a46a880] top-0 w-[24.784px]" data-node-id="I1:20397;1096:260082;101:4821" />
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20397;1096:309665" data-name="Send a package">
                <div className="absolute bg-white h-[76.476px] left-0 overflow-clip shadow-[0px_1.416px_3.541px_0px_#00000026] top-0 w-[276.162px]" data-node-id="I1:20397;1096:309666">
                  <div className="absolute content-stretch flex gap-[63.73px] items-center left-[16.99px] top-[46.74px]" data-node-id="I1:20397;1096:309668">
                    <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20397;1096:309669">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20397;1096:309670" data-name="vuesax/linear/arrow-square-right">
                            <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20397;1096:309671" data-name="arrow-square-right">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight9} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:309675">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="I1:20397;1096:309676" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Send a package
                      </p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[27.616px] h-[505.59px] items-start left-[16.99px] overflow-x-clip overflow-y-auto top-[82.85px]" data-node-id="I1:20397;1096:309677">
                  <div className="content-stretch flex flex-col gap-[3.541px] items-start relative shrink-0" data-node-id="I1:20397;1096:309678">
                    <div className="content-stretch flex gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20397;1096:309679">
                      <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20397;1096:309680">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame61} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309682" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Origin Details
                      </p>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309683">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309684" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20397;1096:309685">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309686" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Address
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309687">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309688" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20397;1096:309689">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309690" style={{ fontVariationSettings: '"wdth" 100' }}>
                          State,Country
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309691">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309692" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20397;1096:309693">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309694" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Phone number
                        </p>
                      </div>
                    </div>
                    <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309695">
                      <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309696" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20397;1096:309697">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309698" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Others
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[9.205px] items-start relative shrink-0" data-node-id="I1:20397;1096:309699">
                    <div className="content-stretch flex flex-col gap-[7.081px] items-start relative shrink-0" data-node-id="I1:20397;1096:309700">
                      <div className="content-stretch flex flex-col gap-[2.832px] items-start relative shrink-0" data-node-id="I1:20397;1096:309701">
                        <div className="content-stretch flex gap-[5.665px] items-center relative shrink-0" data-node-id="I1:20397;1096:309702">
                          <div className="h-[9.058px] relative shrink-0 w-[5.665px]" data-node-id="I1:20397;1096:309703">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame62} />
                          </div>
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309705" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Destination Details
                          </p>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309706">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309707" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20397;1096:309708">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309709" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Address
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309710">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309711" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20397;1096:309712">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309713" style={{ fontVariationSettings: '"wdth" 100' }}>
                              State,Country
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309714">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309715" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20397;1096:309716">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309717" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Phone number
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309718">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309719" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20397;1096:309720">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309721" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Others
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="I1:20397;1096:309722">
                        <div className="content-stretch flex gap-[4.249px] items-center relative shrink-0" data-node-id="I1:20397;1096:309723">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:309724" data-name="vuesax/linear/add-square">
                            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20397;1096:309725" data-name="vuesax/linear/add-square">
                              <div className="col-1 ml-0 mt-0 relative row-1 size-[9.914px]" data-node-id="I1:20397;1096:309726" data-name="add-square">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAddSquare1} />
                              </div>
                            </div>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:309731">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309732" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Add destination
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[27.616px] items-start relative shrink-0" data-node-id="I1:20397;1096:309733">
                      <div className="content-stretch flex flex-col gap-[5.665px] items-start relative shrink-0" data-node-id="I1:20397;1096:309734">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:309735">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309736" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Package Details
                          </p>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309737">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309738" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20397;1096:309739">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309740" style={{ fontVariationSettings: '"wdth" 100' }}>
                              package items
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309741">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309742" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20397;1096:309743">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309744" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Weight of item(kg)
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309745">
                          <div className="bg-white h-[22.659px] relative shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309746" />
                          <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[5.66px] top-[calc(50%-1.04px)]" data-node-id="I1:20397;1096:309747">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#cfcfcf] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309748" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Worth of Items
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col gap-[27.616px] items-start relative shrink-0" data-node-id="I1:20397;1096:309749">
                        <div className="content-stretch flex flex-col gap-[11.33px] items-start relative shrink-0" data-node-id="I1:20397;1096:309750">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:309751">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309752" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Select delivery type
                            </p>
                          </div>
                          <div className="content-stretch flex gap-[16.995px] items-start relative shrink-0" data-node-id="I1:20397;1096:309753">
                            <div className="bg-[#0a46a8] content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col h-[53.108px] items-start relative rounded-[6px] shrink-0 w-[112.589px]" data-node-id="I1:20397;1096:309754">
                              <div className="-translate-x-1/2 absolute content-stretch flex h-[35.405px] items-center justify-center left-[calc(50%-0.29px)] top-[9.21px] w-[67.978px]" data-node-id="I1:20397;1096:309755">
                                <div className="absolute content-stretch flex flex-col gap-[7.081px] items-center left-0 top-0" data-node-id="I1:20397;1096:309756">
                                  <div className="content-stretch flex items-start justify-center relative shrink-0" data-node-id="I1:20397;1096:309757" data-name="vuesax/linear/clock">
                                    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20397;1096:309758" data-name="vuesax/linear/clock">
                                      <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20397;1096:309759" data-name="clock">
                                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock2} />
                                      </div>
                                    </div>
                                  </div>
                                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:20397;1096:309763" style={{ fontVariationSettings: '"wdth" 100' }}>
                                    Instant delivery
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col h-[53.108px] items-start relative rounded-[6px] shrink-0 w-[112.589px]" data-node-id="I1:20397;1096:309764">
                              <div className="-translate-x-1/2 absolute content-stretch flex h-[35.405px] items-center justify-center left-[calc(50%-0.29px)] top-[9.21px] w-[67.978px]" data-node-id="I1:20397;1096:309765">
                                <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[7.081px] items-center left-[calc(50%+0.36px)] top-[calc(50%+0.49px)]" data-node-id="I1:20397;1096:309766">
                                  <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20397;1096:309767">
                                    <div className="-scale-y-100 flex-none rotate-180">
                                      <div className="content-stretch flex flex-col gap-[0.249px] items-center relative">
                                        <div className="relative shrink-0 size-[16.995px]" data-node-id="I1:20397;1096:309768" data-name="simple-line-icons:calender">
                                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSimpleLineIconsCalender1} />
                                        </div>
                                        <div className="content-stretch flex items-start justify-center relative shrink-0" data-node-id="I1:20397;1096:309770" data-name="vuesax/linear/clock">
                                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20397;1096:309771" data-name="vuesax/linear/clock">
                                            <div className="col-1 ml-0 mt-0 relative row-1 size-[0.597px]" data-node-id="I1:20397;1096:309772" data-name="clock">
                                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock3} />
                                            </div>
                                          </div>
                                        </div>
                                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[0.398px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309776" style={{ fontVariationSettings: '"wdth" 100' }}>
                                          Schedule delivery
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:309777" style={{ fontVariationSettings: '"wdth" 100' }}>
                                    Scheduled delivery
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="I1:20397;1096:309778">
                          <div className="bg-[#a7a7a7] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:309779" data-name="log in">
                            <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20397;1096:309780" style={{ fontVariationSettings: '"wdth" 100' }}>
                              <p className="leading-[11.33px]">Next</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20397;1096:317195" data-name="Transaction successful">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-center left-[44.61px] top-[255.63px]" data-node-id="I1:20397;1096:317197">
                  <div className="content-stretch flex h-[16.995px] items-start relative shrink-0 w-[178.443px]" data-node-id="I1:20397;1096:317198" />
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:317200">
                    <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:317201" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Your rider is on the way to your destination
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[0] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:317202" style={{ fontVariationSettings: '"wdth" 100' }}>
                    <span className="leading-[11.33px] text-[10px]" style={{ fontVariationSettings: '"wdth" 100' }}>{`Tracking Number `}</span>
                    <span className="leading-[11.33px] text-[#0a46a8] text-[10px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                      R-7458-4567-4434-5854
                    </span>
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[5.665px] items-start left-[16.99px] top-[406.45px]" data-node-id="I1:20397;1096:317203">
                  <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="I1:20397;1096:317204">
                    <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:317205" data-name="log in">
                      <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20397;1096:317206" style={{ fontVariationSettings: '"wdth" 100' }}>
                        <p className="leading-[11.33px]">Track my item</p>
                      </div>
                    </div>
                  </div>
                  <div className="border-[#0a46a8] border-[0.708px] border-solid content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:317207" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[#0a46a8] text-[12px] text-center whitespace-nowrap" data-node-id="I1:20397;1096:317208" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Go back to homepage</p>
                    </div>
                  </div>
                </div>
                <div className="absolute left-[calc(25%+27.58px)] size-[84.265px] top-[101.97px]" data-node-id="I1:20397;1096:317209" data-name="Component 21">
                  <div className="absolute contents inset-0" data-node-id="I1:20397;1096:317209;51:1383">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" height="84.265" src={imgGroup47638} width="84.265" />
                    <div className="absolute inset-[88.33%_44.33%_0_44%]" data-node-id="I1:20397;1096:317209;51:1385">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse31} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20397;1096:325780" data-name="Delivery successful">
                <div className="absolute content-stretch flex flex-col gap-[5.665px] h-[11.33px] items-center left-[44.61px] top-[255.63px] w-[184.816px]" data-node-id="I1:20397;1096:325782" />
                <div className="absolute content-stretch flex items-start left-[calc(25%+40.32px)] top-[341.31px]" data-node-id="I1:20397;1096:325787">
                  <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:325788" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Rate Rider
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col items-center left-[16.99px] top-[490.72px]" data-node-id="I1:20397;1096:325789">
                  <div className="bg-[#0a46a8] content-stretch flex flex-col items-center px-[103.384px] py-[10.622px] relative rounded-[6px] shrink-0 w-[242.173px]" data-node-id="I1:20397;1096:325790" data-name="log in">
                    <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" data-node-id="I1:20397;1096:325791" style={{ fontVariationSettings: '"wdth" 100' }}>
                      <p className="leading-[11.33px]">Done</p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[11.33px] items-start left-[calc(25%+9.87px)] top-[363.97px]" data-node-id="I1:20397;1096:325792">
                  <div className="h-[11.618px] relative shrink-0 w-[12.173px]" data-node-id="I1:20397;1096:325793">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame130} />
                  </div>
                  <div className="h-[11.618px] relative shrink-0 w-[12.173px]" data-node-id="I1:20397;1096:325795">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame130} />
                  </div>
                  <div className="h-[11.618px] relative shrink-0 w-[12.173px]" data-node-id="I1:20397;1096:325797">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame130} />
                  </div>
                  <div className="h-[11.618px] relative shrink-0 w-[12.173px]" data-node-id="I1:20397;1096:325799">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame130} />
                  </div>
                  <div className="h-[11.618px] relative shrink-0 w-[12.173px]" data-node-id="I1:20397;1096:325801">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame130} />
                  </div>
                </div>
                <div className="absolute bg-white content-stretch drop-shadow-[0px_1.416px_1.77px_#00000026] flex flex-col items-start justify-center left-[16.29px] pl-[8.497px] pr-[173.487px] py-[12.038px] top-[401.5px] w-[242.173px]" data-node-id="I1:20397;1096:325803">
                  <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:325804">
                    <div className="relative shrink-0 size-[11.33px]" data-node-id="I1:20397;1096:325805" data-name="ic:baseline-feedback">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcBaselineFeedback1} />
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[11.33px] left-[19.83px] text-[#717784] text-[10px] top-0 whitespace-nowrap" data-node-id="I1:20397;1096:325807" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Add feedback
                    </p>
                  </div>
                </div>
                <div className="absolute left-[calc(25%+27.58px)] size-[84.265px] top-[101.97px]" data-node-id="I1:20397;1096:325808" data-name="Component 21">
                  <div className="absolute contents inset-0" data-node-id="I1:20397;1096:325808;51:1383">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" height="84.265" src={imgGroup47638} width="84.265" />
                    <div className="absolute inset-[88.33%_44.33%_0_44%]" data-node-id="I1:20397;1096:325808;51:1385">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse31} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute bg-white h-[597.644px] left-[-4.96px] overflow-clip top-[-11.33px] w-[276.162px]" data-node-id="I1:20397;1096:335828" data-name="Chat driver">
                <div className="absolute h-[206.06px] left-[-0.71px] overflow-clip top-[436.9px] w-[276.162px]" data-node-id="I1:20397;1096:335830" data-name="Alphabetic 1">
                  <div className="absolute contents inset-[0_-13.59%_0_0]" data-node-id="I1:20397;1096:335831" data-name="System-/-Keyboards-/-iPhone-/-Light-/-Alphabetic">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemKeyboardsIPhoneLightAlphabetic1} />
                    <div className="absolute contents inset-[2.75%_-13.59%_27.15%_0.8%]" data-node-id="I1:20397;1096:335836" data-name="Keys">
                      <div className="absolute contents inset-[58.42%_1.73%_27.15%_75.02%]" data-node-id="I1:20397;1096:335837" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Gray">
                        <div className="absolute inset-[58.42%_1.73%_27.15%_75.02%]" data-node-id="I1:20397;1096:335838" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-4.41%_-11.9%_-4.41%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle6} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[61.86%_10.55%_31.84%_83.91%] leading-[normal] text-[12px] text-black" data-node-id="I1:20397;1096:335841" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Go
                        </p>
                      </div>
                      <div className="absolute contents inset-[58.42%_26.56%_27.15%_25.37%]" data-node-id="I1:20397;1096:335842" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Small">
                        <div className="absolute inset-[58.42%_26.56%_27.15%_25.37%]" data-node-id="I1:20397;1096:335843" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-2.13%_-11.9%_-2.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle7} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[61.86%_44.98%_31.84%_43.66%] leading-[normal] text-[12px] text-black" data-node-id="I1:20397;1096:335846" style={{ fontVariationSettings: '"wdth" 100' }}>
                          space
                        </p>
                      </div>
                      <div className="absolute contents inset-[58.42%_76.22%_27.15%_0.8%]" data-node-id="I1:20397;1096:335847" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Gray">
                        <div className="absolute inset-[58.42%_76.22%_27.15%_0.8%]" data-node-id="I1:20397;1096:335848" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-4.46%_-11.9%_-4.46%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle8} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[61.86%_84.04%_31.84%_8.83%] leading-[normal] text-[12px] text-black" data-node-id="I1:20397;1096:335851" style={{ fontVariationSettings: '"wdth" 100' }}>
                          123
                        </p>
                      </div>
                      <div className="absolute contents inset-[34.36%_-13.59%_45.7%_87.18%]" data-node-id="I1:20397;1096:335852" data-name="Delete">
                        <div className="absolute contents inset-[34.36%_-13.59%_45.7%_87.18%]" data-node-id="I1:20397;1096:335853" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Gray">
                          <div className="absolute inset-[39.86%_1.73%_45.7%_87.18%]" data-node-id="I1:20397;1096:335854" data-name="Rectangle">
                            <div className="absolute inset-[-7.14%_-9.24%_-11.9%_-9.24%]">
                              <img alt="" className="block max-w-none size-full" src={imgRectangle9} />
                            </div>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[34.36%_-13.59%_59.33%_87.18%] leading-[normal] text-[12px] text-[transparent]" data-node-id="I1:20397;1096:335857" style={{ fontVariationSettings: '"wdth" 100' }}>
                            ​
                          </p>
                        </div>
                        <div className="absolute inset-[44.21%_4.29%_49.95%_89.73%]" data-node-id="I1:20397;1096:335858" data-name="Delete-Button">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDeleteButton1} />
                        </div>
                      </div>
                      <div className="absolute contents inset-[32.13%_72.79%_45.7%_0.8%]" data-node-id="I1:20397;1096:335859" data-name="Shift">
                        <div className="absolute contents inset-[32.13%_72.79%_45.7%_0.8%]" data-node-id="I1:20397;1096:335860" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                          <div className="absolute inset-[39.86%_88.11%_45.7%_0.8%]" data-node-id="I1:20397;1096:335861" data-name="Rectangle">
                            <div className="absolute inset-[-7.14%_-9.24%_-11.9%_-9.24%]">
                              <img alt="" className="block max-w-none size-full" src={imgRectangle10} />
                            </div>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[32.13%_72.79%_58.65%_0.8%] leading-[normal] text-[16px] text-[transparent]" data-node-id="I1:20397;1096:335864" style={{ fontVariationSettings: '"wdth" 100' }}>
                            ​
                          </p>
                        </div>
                        <div className="absolute inset-[44.05%_91.13%_50.29%_3.88%]" data-node-id="I1:20397;1096:335865" data-name="Vector">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector322} />
                        </div>
                      </div>
                      <div className="absolute contents inset-[39.86%_16.26%_45.7%_75.29%]" data-node-id="I1:20397;1096:335866" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[39.86%_16.26%_45.7%_75.29%]" data-node-id="I1:20397;1096:335867" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_17.59%_48.68%_77.12%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335870" style={{ fontVariationSettings: '"wdth" 100' }}>
                          M
                        </p>
                      </div>
                      <div className="absolute contents inset-[39.86%_26.3%_45.7%_65.25%]" data-node-id="I1:20397;1096:335871" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[39.86%_26.3%_45.7%_65.25%]" data-node-id="I1:20397;1096:335872" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_28.03%_48.68%_67.48%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335875" style={{ fontVariationSettings: '"wdth" 100' }}>
                          N
                        </p>
                      </div>
                      <div className="absolute contents inset-[39.86%_36.33%_45.7%_55.21%]" data-node-id="I1:20397;1096:335876" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[39.86%_36.33%_45.7%_55.21%]" data-node-id="I1:20397;1096:335877" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_38.35%_48.68%_57.69%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335880" style={{ fontVariationSettings: '"wdth" 100' }}>
                          B
                        </p>
                      </div>
                      <div className="absolute contents inset-[39.86%_46.11%_45.7%_45.44%]" data-node-id="I1:20397;1096:335881" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[39.86%_46.11%_45.7%_45.44%]" data-node-id="I1:20397;1096:335882" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_48.17%_48.68%_47.87%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335885" style={{ fontVariationSettings: '"wdth" 100' }}>
                          V
                        </p>
                      </div>
                      <div className="absolute contents inset-[39.86%_56.14%_45.7%_35.4%]" data-node-id="I1:20397;1096:335886" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[39.86%_56.14%_45.7%_35.4%]" data-node-id="I1:20397;1096:335887" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_58.33%_48.68%_37.71%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335890" style={{ fontVariationSettings: '"wdth" 100' }}>
                          C
                        </p>
                      </div>
                      <div className="absolute contents inset-[39.86%_65.92%_45.7%_25.63%]" data-node-id="I1:20397;1096:335891" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[39.86%_65.92%_45.7%_25.63%]" data-node-id="I1:20397;1096:335892" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_67.99%_48.68%_28.04%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335895" style={{ fontVariationSettings: '"wdth" 100' }}>
                          X
                        </p>
                      </div>
                      <div className="absolute contents inset-[39.86%_75.96%_45.7%_15.59%]" data-node-id="I1:20397;1096:335896" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[39.86%_75.96%_45.7%_15.59%]" data-node-id="I1:20397;1096:335897" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_78.24%_48.68%_18.06%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335900" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Z
                        </p>
                      </div>
                      <div className="absolute contents inset-[21.31%_6.49%_64.26%_85.06%]" data-node-id="I1:20397;1096:335901" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[21.31%_6.49%_64.26%_85.06%]" data-node-id="I1:20397;1096:335902" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_8.76%_67.24%_87.81%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335905" style={{ fontVariationSettings: '"wdth" 100' }}>
                          L
                        </p>
                      </div>
                      <div className="absolute contents inset-[21.31%_16.52%_64.26%_75.02%]" data-node-id="I1:20397;1096:335906" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[21.31%_16.52%_64.26%_75.02%]" data-node-id="I1:20397;1096:335907" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_18.54%_67.24%_77.5%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335910" style={{ fontVariationSettings: '"wdth" 100' }}>
                          K
                        </p>
                      </div>
                      <div className="absolute contents inset-[21.31%_26.3%_64.26%_65.25%]" data-node-id="I1:20397;1096:335911" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[21.31%_26.3%_64.26%_65.25%]" data-node-id="I1:20397;1096:335912" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_28.48%_67.24%_68.08%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335915" style={{ fontVariationSettings: '"wdth" 100' }}>
                          J
                        </p>
                      </div>
                      <div className="absolute contents inset-[21.31%_36.33%_64.26%_55.21%]" data-node-id="I1:20397;1096:335916" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[21.31%_36.33%_64.26%_55.21%]" data-node-id="I1:20397;1096:335917" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_38.07%_67.24%_57.44%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335920" style={{ fontVariationSettings: '"wdth" 100' }}>
                          H
                        </p>
                      </div>
                      <div className="absolute contents inset-[21.31%_46.11%_64.26%_45.44%]" data-node-id="I1:20397;1096:335921" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[21.31%_46.11%_64.26%_45.44%]" data-node-id="I1:20397;1096:335922" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_48.12%_67.24%_47.65%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335925" style={{ fontVariationSettings: '"wdth" 100' }}>
                          G
                        </p>
                      </div>
                      <div className="absolute contents inset-[21.31%_56.14%_64.26%_35.4%]" data-node-id="I1:20397;1096:335926" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[21.31%_56.14%_64.26%_35.4%]" data-node-id="I1:20397;1096:335927" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_58.43%_67.24%_38.13%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335930" style={{ fontVariationSettings: '"wdth" 100' }}>
                          F
                        </p>
                      </div>
                      <div className="absolute contents inset-[21.31%_65.92%_64.26%_25.63%]" data-node-id="I1:20397;1096:335931" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[21.31%_65.92%_64.26%_25.63%]" data-node-id="I1:20397;1096:335932" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_68.14%_67.24%_27.9%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335935" style={{ fontVariationSettings: '"wdth" 100' }}>
                          D
                        </p>
                      </div>
                      <div className="absolute contents inset-[21.31%_75.96%_64.26%_15.59%]" data-node-id="I1:20397;1096:335936" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[21.31%_75.96%_64.26%_15.59%]" data-node-id="I1:20397;1096:335937" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_78.17%_67.24%_18.13%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335940" style={{ fontVariationSettings: '"wdth" 100' }}>
                          S
                        </p>
                      </div>
                      <div className="absolute contents inset-[21.31%_85.73%_64.26%_5.82%]" data-node-id="I1:20397;1096:335941" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[21.31%_85.73%_64.26%_5.82%]" data-node-id="I1:20397;1096:335942" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_87.79%_67.24%_8.25%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335945" style={{ fontVariationSettings: '"wdth" 100' }}>
                          A
                        </p>
                      </div>
                      <div className="absolute contents inset-[2.75%_1.73%_82.82%_89.82%]" data-node-id="I1:20397;1096:335946" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[2.75%_1.73%_82.82%_89.82%]" data-node-id="I1:20397;1096:335947" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_3.68%_85.8%_92.36%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335950" style={{ fontVariationSettings: '"wdth" 100' }}>
                          P
                        </p>
                      </div>
                      <div className="absolute contents inset-[2.75%_11.5%_82.82%_80.04%]" data-node-id="I1:20397;1096:335951" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[2.75%_11.5%_82.82%_80.04%]" data-node-id="I1:20397;1096:335952" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_13.59%_85.8%_82.18%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335955" style={{ fontVariationSettings: '"wdth" 100' }}>
                          O
                        </p>
                      </div>
                      <div className="absolute contents inset-[2.75%_21.54%_82.82%_70.01%]" data-node-id="I1:20397;1096:335956" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[2.75%_21.54%_82.82%_70.01%]" data-node-id="I1:20397;1096:335957" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_24.51%_85.8%_73.64%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335960" style={{ fontVariationSettings: '"wdth" 100' }}>
                          I
                        </p>
                      </div>
                      <div className="absolute contents inset-[2.75%_31.31%_82.82%_60.23%]" data-node-id="I1:20397;1096:335961" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[2.75%_31.31%_82.82%_60.23%]" data-node-id="I1:20397;1096:335962" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_33.56%_85.8%_62.47%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335965" style={{ fontVariationSettings: '"wdth" 100' }}>
                          U
                        </p>
                      </div>
                      <div className="absolute contents inset-[2.75%_41.35%_82.82%_50.2%]" data-node-id="I1:20397;1096:335966" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[2.75%_41.35%_82.82%_50.2%]" data-node-id="I1:20397;1096:335967" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_43.63%_85.8%_52.68%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335970" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Y
                        </p>
                      </div>
                      <div className="absolute contents inset-[2.75%_51.13%_82.82%_40.42%]" data-node-id="I1:20397;1096:335971" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[2.75%_51.13%_82.82%_40.42%]" data-node-id="I1:20397;1096:335972" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_53.33%_85.8%_42.97%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335975" style={{ fontVariationSettings: '"wdth" 100' }}>
                          T
                        </p>
                      </div>
                      <div className="absolute contents inset-[2.75%_61.16%_82.82%_30.38%]" data-node-id="I1:20397;1096:335976" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[2.75%_61.16%_82.82%_30.38%]" data-node-id="I1:20397;1096:335977" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_63.43%_85.8%_32.87%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335980" style={{ fontVariationSettings: '"wdth" 100' }}>
                          R
                        </p>
                      </div>
                      <div className="absolute contents inset-[2.75%_70.94%_82.82%_20.61%]" data-node-id="I1:20397;1096:335981" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[2.75%_70.94%_82.82%_20.61%]" data-node-id="I1:20397;1096:335982" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_73.29%_85.8%_23.27%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335985" style={{ fontVariationSettings: '"wdth" 100' }}>
                          E
                        </p>
                      </div>
                      <div className="absolute contents inset-[2.75%_80.97%_82.82%_10.57%]" data-node-id="I1:20397;1096:335986" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[2.75%_80.97%_82.82%_10.57%]" data-node-id="I1:20397;1096:335987" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_82.59%_85.8%_12.13%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335990" style={{ fontVariationSettings: '"wdth" 100' }}>
                          W
                        </p>
                      </div>
                      <div className="absolute contents inset-[2.75%_90.75%_82.82%_0.8%]" data-node-id="I1:20397;1096:335991" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                        <div className="absolute inset-[2.75%_90.75%_82.82%_0.8%]" data-node-id="I1:20397;1096:335992" data-name="Rectangle">
                          <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                            <img alt="" className="block max-w-none size-full" src={imgRectangle11} />
                          </div>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_92.83%_85.8%_2.94%] leading-[normal] text-[16px] text-black" data-node-id="I1:20397;1096:335995" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Q
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex gap-[0.708px] items-center left-[16.99px] top-[397.96px]" data-node-id="I1:20397;1096:335996">
                  <div className="content-stretch flex gap-[4.957px] items-center relative shrink-0" data-node-id="I1:20397;1096:335997">
                    <div className="h-[19.119px] relative shrink-0 w-[19.696px]" data-node-id="I1:20397;1096:335998" data-name="Emoji">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEmoji2} />
                    </div>
                    <div className="bg-[#cfcfcf] content-stretch flex flex-col gap-[6.373px] h-[28.324px] items-center pb-[7.081px] pt-[5.665px] relative rounded-[6px] shrink-0 w-[189.065px]" data-node-id="I1:20397;1096:335999">
                      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Roboto'] font-normal justify-center leading-[0] left-[22.66px] text-[#717784] text-[10px] top-[calc(50%-0.83px)] whitespace-nowrap" data-node-id="I1:20397;1096:336000" style={{ fontVariationSettings: '"wdth" 100' }}>
                        <p className="leading-[11.33px]">Enter message</p>
                      </div>
                      <div className="-translate-y-1/2 absolute h-[11.983px] left-[90.66%] right-[4.84%] top-[calc(50%+0.17px)]" data-node-id="I1:20397;1096:336001" data-name="Dictation">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDictation1} />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0 size-[31.065px]" data-node-id="I1:20397;0:2">
                    <div className="flex-none rotate-[58.82deg]">
                      <div className="bg-white content-stretch flex items-start relative" data-name="vuesax/broken/triangle">
                        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20397;0:2;1096:336003" data-name="vuesax/broken/triangle">
                          <div className="col-1 ml-0 mt-0 relative row-1 size-[22.621px]" data-node-id="I1:20397;0:2;1096:336004" data-name="triangle">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTriangle1} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute bg-white h-[76.476px] left-0 overflow-clip shadow-[0px_1.416px_3.541px_0px_#00000026] top-0 w-[276.162px]" data-node-id="I1:20397;1096:336009">
                  <div className="absolute h-[16.283px] left-[242.15px] top-[44.61px] w-[16.457px]" data-node-id="I1:20397;1096:336011" data-name="fluent:call-20-regular" />
                </div>
                <div className="absolute content-stretch flex gap-[59.481px] items-center left-[16.99px] top-[36.82px]" data-node-id="I1:20397;1096:336012">
                  <div className="content-stretch flex gap-[46.735px] items-center relative shrink-0" data-node-id="I1:20397;1096:336013">
                    <div className="flex items-center justify-center relative shrink-0" data-node-id="I1:20397;1096:336014">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:20397;1096:336015" data-name="vuesax/linear/arrow-square-right">
                            <div className="col-1 ml-0 mt-0 relative row-1 size-[16.995px]" data-node-id="I1:20397;1096:336016" data-name="arrow-square-right">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight9} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="content-stretch flex items-center relative shrink-0" data-node-id="I1:20397;1096:336020" data-name="profilr">
                      <div className="content-stretch flex gap-[6.102px] items-center relative shrink-0" data-node-id="I1:20397;1096:336021">
                        <div className="border-[#cfcfcf] border-[0.508px] border-solid relative rounded-[16px] shrink-0 size-[30.508px]" data-node-id="I1:20397;1096:336022">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgFrame84} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[2.034px] items-start relative shrink-0" data-node-id="I1:20397;1096:336023">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:336024">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:336025" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Chinoso James
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="I1:20397;1096:336026">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[11.33px] relative shrink-0 text-[#0a46a8] text-[10px] whitespace-nowrap" data-node-id="I1:20397;1096:336027" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Online
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="h-[13.026px] relative shrink-0 w-[9.943px]" data-node-id="I1:20397;1096:336028" data-name="Vector">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector323} />
                  </div>
                </div>
                <div className="absolute bg-[#0a46a8] content-stretch flex items-start left-[calc(25%+33.95px)] p-[7.081px] rounded-[6px] top-[97.72px]" data-node-id="I1:20397;1096:336029">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[10px] text-white w-[141.622px]" data-node-id="I1:20397;1096:336030" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Hello, Please check your phone, I just booked you to deliver my stuff
                  </p>
                </div>
                <div className="absolute bg-[#0a46a8] content-stretch flex items-start left-[calc(50%+17.62px)] pl-[6.373px] py-[7.081px] rounded-[6px] top-[222.35px]" data-node-id="I1:20397;1096:336031">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[10px] text-white w-[96.303px]" data-node-id="I1:20397;1096:336032" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Alright, I wll be waiting
                  </p>
                </div>
                <div className="absolute bg-[#cfcfcf] content-stretch flex items-start left-[18.41px] p-[7.081px] rounded-[6px] top-[143.04px]" data-node-id="I1:20397;1096:336033">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] w-[141.622px]" data-node-id="I1:20397;1096:336034" style={{ fontVariationSettings: '"wdth" 100' }}>
                    Thank you for contacting me.
                  </p>
                </div>
                <div className="absolute bg-[#cfcfcf] content-stretch flex items-start left-[18.41px] p-[7.081px] rounded-[6px] top-[177.03px]" data-node-id="I1:20397;1096:336035">
                  <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[11.33px] relative shrink-0 text-[#1f2430] text-[10px] w-[141.622px]" data-node-id="I1:20397;1096:336036" style={{ fontVariationSettings: '"wdth" 100' }}>
                    I am already on my way to the pick up venue.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
        </div>
      </div>
    </section>
  );
}
