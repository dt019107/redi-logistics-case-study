import {
  img,
  imgAddSquare,
  imgAkarIconsFacebookFill1,
  imgAkarIconsFacebookFill2,
  imgAkarIconsGoogleContainedFill1,
  imgAkarIconsGoogleContainedFill2,
  imgAntDesignAppleFilled1,
  imgAntDesignAppleFilled2,
  imgArrowSquareRight1,
  imgArrowSquareRight2,
  imgArrowSquareRight3,
  imgArrowSquareRight4,
  imgArrowSquareRight5,
  imgArrowSquareRight6,
  imgArrowSquareRight7,
  imgBiCreditCard2BackFill,
  imgCarbonTwoPersonLift2,
  imgCarbonTwoPersonLift3,
  imgClock,
  imgClock1,
  imgCodiconPackage1,
  imgDeleteButton,
  imgDictation,
  imgEllipse4,
  imgEmoji1,
  imgEyeSlash1,
  imgEyeSlash2,
  imgEyeSlash3,
  imgEyeSlash4,
  imgFrame100,
  imgFrame101,
  imgFrame102,
  imgFrame128,
  imgFrame129,
  imgFrame157,
  imgFrame159,
  imgFrame178,
  imgFrame20,
  imgFrame50,
  imgFrame51,
  imgFrame52,
  imgFrame53,
  imgFrame54,
  imgFrame59,
  imgFrame60,
  imgFrame83,
  imgFrame84,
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
  imgGoodTick1,
  imgGoodTickActive,
  imgGroup23,
  imgGroup24,
  imgGroup25,
  imgGroup26,
  imgGroup27,
  imgGroup28,
  imgHealthiconsCallCentre1,
  imgIcBaselineFeedback,
  imgIcRoundLogOut1,
  imgIconsPin2,
  imgIconsPin3,
  imgImage1,
  imgImage46,
  imgImage48,
  imgImage49,
  imgImage50,
  imgImage52,
  imgImage53,
  imgImage54,
  imgImage55,
  imgImage56,
  imgImage57,
  imgImage58,
  imgImage59,
  imgImage60,
  imgImage61,
  imgImage62,
  imgIonKeypadOutline,
  imgNotification2,
  imgRadioHover,
  imgRadioPressed,
  imgRadixIconsSpeakerLoud,
  imgRectangle,
  imgRectangle1,
  imgRectangle2,
  imgRectangle3,
  imgRectangle4,
  imgRectangle5,
  imgSimpleLineIconsCalender,
  imgSystemKeyboardsIPhoneLightAlphabetic,
  imgTriangle,
  imgVector255,
  imgVector256,
  imgVector257,
  imgVector258,
  imgVector259,
  imgVuesaxLinearMap1,
  imgVuesaxLinearNotification1,
  imgVuesaxLinearSearchNormal1,
  imgVuesaxLinearSearchNormal2,
  imgVuesaxLinearSearchNormal3,
  imgVuesaxLinearSun,
  imgVuesaxLinearWallet5,
} from '../assetsMap';
import { useRef, useState } from 'react';
import { AnimatedGoodTick, PaymentMethodSelector } from '../components/InteractivePrimitives';
import SectionHeader from '../components/SectionHeader';
import ScreenLightbox from '../components/ScreenLightbox';
import { gsap, ScrollTrigger, useGsapScope } from '../lib/gsap';

const WIREFRAME_SCREENS = [
  { src: imgImage48, label: 'Wireframe 01 — Splash & Onboarding' },
  { src: imgImage46, label: 'Wireframe 02 — Onboarding Flow' },
  { src: imgImage62, label: 'Wireframe 03 — Sign Up & Login' },
  { src: imgImage49, label: 'Wireframe 04 — Verification & OTP' },
  { src: imgImage50, label: 'Wireframe 05 — Home Dashboard' },
  { src: imgImage52, label: 'Wireframe 06 — Send Package' },
  { src: imgImage53, label: 'Wireframe 07 — Package Details' },
  { src: imgImage54, label: 'Wireframe 08 — Rider Selection' },
  { src: imgImage55, label: 'Wireframe 09 — Route & Map' },
  { src: imgImage56, label: 'Wireframe 10 — Payment Options' },
  { src: imgImage57, label: 'Wireframe 11 — Booking Confirmation' },
  { src: imgImage58, label: 'Wireframe 12 — Live Tracking' },
  { src: imgImage59, label: 'Wireframe 13 — Wallet & History' },
  { src: imgImage60, label: 'Wireframe 14 — Notifications' },
  { src: imgImage61, label: 'Wireframe 15 — Profile & Settings' },
];

export default function WireframeAndLofiSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useGsapScope(sectionRef, () => {
    ScrollTrigger.batch('[data-gsap="wireframe-card"]', {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        gsap.from(batch, {
          opacity: 0,
          y: 22,
          duration: 0.45,
          stagger: 0.045,
          ease: 'power3.out',
        });
      },
    });
  });

  return (
    <section ref={sectionRef} id="wireframes" className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20">
      <div className="flex flex-col gap-20 items-start relative w-full" data-node-id="1:18586">
              <div className="content-stretch flex flex-col gap-10 items-start relative shrink-0 w-full" data-node-id="1:18587">
                <SectionHeader
                  chapter="08 / Wireframes"
                  title="Wireframe Screens"
                  subtitle="Low-level structural sketches exploring screen hierarchy, booking steps, and navigation before visual styling. Click any screen to inspect."
                />
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 w-full" data-node-id="1:18590">
                  {WIREFRAME_SCREENS.map((screen, idx) => (
                    <button
                      key={screen.label}
                      type="button"
                      data-gsap="wireframe-card"
                      onClick={() => setLightboxIdx(idx)}
                      className="group relative aspect-[326/705] w-full rounded-2xl border border-[#1f2430]/15 bg-white shadow-sm overflow-hidden hover:border-[#0a46a8]/50 transition-colors cursor-zoom-in text-left"
                    >
                      <img
                        alt={screen.label}
                        className="size-full object-cover"
                        src={screen.src}
                      />
                      <span className="sr-only">{screen.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-10 items-start relative shrink-0 w-full" data-node-id="1:18611">
                <SectionHeader
                  chapter="09 / Low-Fidelity"
                  title="Lo-Fi Screens"
                  subtitle="Greyscale UI screens validating spacing, form inputs, and interactive states, including clickable payment options and confirmation feedback."
                />
                <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full" data-node-id="1:18613">
                  <div className="content-stretch flex flex-wrap gap-[48px] items-center justify-center xl:justify-start relative shrink-0 w-full" data-node-id="1:18614">
                    <div className="bg-white border-[#141414] border-[0.892px] border-solid h-[752.702px] overflow-clip relative rounded-[16px] shrink-0 w-[347.813px]" data-node-id="1:18615" data-name="Splash">
                      <div className="absolute bg-white h-[116.845px] left-[-0.89px] top-[-0.89px] w-[292.305px]" data-node-id="1:18616" />
                      <div className="absolute h-[41.916px] left-[114.15px] overflow-clip top-[354.06px] w-[116.829px]" data-node-id="1:18617" data-name="Frame">
                        <div className="absolute contents inset-0" data-node-id="1:18618" data-name="Group">
                          <div className="absolute inset-[0_0_0_32.58%]" data-node-id="1:18619" data-name="Group">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup23} />
                          </div>
                          <div className="absolute inset-[0.21%_70.84%_6.48%_0]" data-node-id="1:18633" data-name="Group">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup24} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white border-[#141414] border-[0.892px] border-solid h-[752.702px] overflow-clip relative rounded-[16px] shrink-0 w-[347.813px]" data-node-id="1:18638" data-name="Onboarding 4">
                      <div className="absolute content-stretch flex flex-col gap-[73.13px] items-center left-[20.51px] top-[454.83px]" data-node-id="1:18640">
                        <div className="content-stretch flex flex-col gap-[43.7px] items-center relative shrink-0" data-node-id="1:18641">
                          <div className="content-stretch flex flex-col gap-[10.702px] items-end relative shrink-0" data-node-id="1:18642">
                            <div className="content-stretch flex items-start p-[4.459px] relative shrink-0" data-node-id="1:18643">
                              <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[21.404px] relative shrink-0 text-[#1f2430] text-[20px] text-center w-[255.954px]" data-node-id="1:18644" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Flexible Payment
                              </p>
                            </div>
                            <div className="content-stretch flex items-start p-[4.459px] relative shrink-0" data-node-id="1:18645">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[17.837px] relative shrink-0 text-[#1f2430] text-[14px] text-center w-[256.846px]" data-node-id="1:18646" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Different modes of payment either before and after delivery without stress
                              </p>
                            </div>
                          </div>
                          <div className="content-stretch flex gap-[7.491px] items-start relative shrink-0" data-node-id="1:18647">
                            <div className="bg-[#3a3a3a] relative rounded-[6px] shrink-0 size-[7.491px]" data-node-id="1:18648" />
                            <div className="bg-[#3a3a3a] relative rounded-[6px] shrink-0 size-[7.491px]" data-node-id="1:18649" />
                            <div className="bg-[#3a3a3a] relative rounded-[6px] shrink-0 size-[7.491px]" data-node-id="1:18650" />
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[206.012px] items-start relative shrink-0" data-node-id="1:18651">
                          <div className="border-[#3a3a3a] border-[0.892px] border-solid content-stretch flex items-start px-[16.216px] py-[8.369px] relative rounded-[6px] shrink-0" data-node-id="1:18652" data-name="Button 6">
                            <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[8.369px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="I1:18652;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Skip
                            </p>
                          </div>
                          <div className="bg-[#3a3a3a] content-stretch flex items-start px-[16.216px] py-[8.369px] relative rounded-[6px] shrink-0" data-node-id="1:18653" data-name="Button 5">
                            <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[8.369px] relative shrink-0 text-[10px] text-white whitespace-nowrap" data-node-id="I1:18653;25:75" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Next
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bg-[#d9d9d9] h-[307.68px] left-[26.75px] top-[110.59px] w-[291.627px]" data-node-id="1:18654" />
                    </div>
                    <div className="bg-white border-[0.892px] border-black border-solid h-[752.702px] overflow-clip relative rounded-[16px] shrink-0 w-[347.813px]" data-node-id="1:18655" data-name="Onboarding 3">
                      <div className="absolute content-stretch flex flex-col gap-[43.7px] items-center left-[34.66px] top-[454.83px]" data-node-id="1:18657">
                        <div className="content-stretch flex flex-col gap-[10.702px] items-start relative shrink-0" data-node-id="1:18658">
                          <div className="content-stretch flex items-start p-[4.459px] relative shrink-0" data-node-id="1:18659">
                            <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[21.404px] relative shrink-0 text-[#1f2430] text-[20px] text-center w-[255.954px]" data-node-id="1:18660" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Real-time Tracking
                            </p>
                          </div>
                          <div className="content-stretch flex items-start p-[4.459px] relative shrink-0" data-node-id="1:18661">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[17.837px] relative shrink-0 text-[#1f2430] text-[14px] text-center w-[268.44px]" data-node-id="1:18662" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Track your packages/items from the comfort of your home till final destination
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[7.491px] items-start relative shrink-0" data-node-id="1:18663">
                          <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[7.491px]" data-node-id="1:18664" />
                          <div className="bg-[#a7a7a7] relative rounded-[6px] shrink-0 size-[7.491px]" data-node-id="1:18665" />
                          <div className="bg-[#3a3a3a] relative rounded-[6px] shrink-0 size-[7.491px]" data-node-id="1:18666" />
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[7.135px] items-center left-[20.51px] top-[647.47px]" data-node-id="1:18667">
                        <div className="bg-[#3a3a3a] content-stretch flex flex-col items-center px-[130.207px] py-[13.377px] relative rounded-[6px] shrink-0 w-[305.005px]" data-node-id="1:18668" data-name="signup">
                          <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap" data-node-id="1:18669" style={{ fontVariationSettings: '"wdth" 100' }}>
                            <p className="leading-[14.269px]">Sign Up</p>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[0.892px] items-start relative shrink-0" data-node-id="1:18670" data-name="Sign in">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.269px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="1:18671" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Already have an account?
                          </p>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18672">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18673" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Sign in
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bg-[#d9d9d9] h-[307.68px] left-[26.75px] top-[110.59px] w-[291.627px]" data-node-id="1:18674" />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-wrap gap-[48px] items-center justify-center xl:justify-start relative shrink-0 w-full" data-node-id="1:18675">
                    <div className="bg-white border-[0.892px] border-black border-solid h-[752.702px] overflow-clip relative rounded-[16px] shrink-0 w-[347.813px]" data-node-id="1:18676" data-name="Sign In">
                      <div className="absolute content-stretch flex flex-col gap-[7.135px] items-start left-[20.51px] top-[71.35px]" data-node-id="1:18678" data-name="create account">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18679">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[26.755px] relative shrink-0 text-[#1f2430] text-[20px] text-center whitespace-nowrap" data-node-id="1:18680" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Create an account
                          </p>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18681">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18682" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Complete the sign up process to get started
                          </p>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[21.404px] items-start left-[20.51px] top-[146.26px]" data-node-id="1:18683" data-name="input firld">
                        <div className="content-stretch flex flex-col gap-[7.135px] items-start relative shrink-0" data-node-id="1:18684">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18685">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18686" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Full Name
                            </p>
                          </div>
                          <div className="border-[#3a3a3a] border-[0.892px] border-solid content-stretch flex items-start pl-[8.918px] pr-[225.632px] py-[12.486px] relative rounded-[6px] shrink-0" data-node-id="1:18687">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-pre" data-node-id="1:18688" style={{ fontVariationSettings: '"wdth" 100' }}>{`Abecd   fsgh`}</p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[7.135px] items-start relative shrink-0" data-node-id="1:18689">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18690">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18691" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Phone Number
                            </p>
                          </div>
                          <div className="border-[#3a3a3a] border-[0.892px] border-solid content-stretch flex items-start pl-[8.918px] pr-[210.471px] py-[12.486px] relative rounded-[6px] shrink-0" data-node-id="1:18692">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18693" style={{ fontVariationSettings: '"wdth" 100' }}>
                              000000000000
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[7.135px] items-start relative shrink-0" data-node-id="1:18694">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18695">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18696" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Email Address
                            </p>
                          </div>
                          <div className="border-[#3a3a3a] border-[0.892px] border-solid content-stretch flex items-start pl-[8.918px] pr-[170.339px] py-[12.486px] relative rounded-[6px] shrink-0 w-[305.005px]" data-node-id="1:18697">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18698" style={{ fontVariationSettings: '"wdth" 100' }}>
                              ***********@mail.com
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[7.135px] items-start relative shrink-0" data-node-id="1:18699">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18700">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18701" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Password
                            </p>
                          </div>
                          <div className="border-[#3a3a3a] border-[0.892px] border-solid content-stretch flex gap-[8.918px] items-start pl-[8.918px] pr-[239.901px] py-[12.486px] relative rounded-[6px] shrink-0" data-node-id="1:18702">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18703" style={{ fontVariationSettings: '"wdth" 100' }}>
                              **********
                            </p>
                            <div className="absolute left-[271.12px] size-[12.486px] top-[11.59px]" data-node-id="1:18704" data-name="vuesax/linear/eye-slash">
                              <div className="absolute contents inset-[-0.01%_0_0.01%_0]" data-node-id="1:18705" data-name="vuesax/linear/eye-slash">
                                <div className="absolute inset-[-0.01%_0_0.01%_0]" data-node-id="1:18706" data-name="eye-slash">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash1} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex gap-[9.81px] items-start left-[20.51px] top-[460.18px]" data-node-id="1:18714" data-name="terms and condition">
                        <div className="border-[#3a3a3a] border-[0.892px] border-solid relative rounded-[6px] shrink-0 size-[12.486px]" data-node-id="1:18715" data-name="Checkbox" />
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18716">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal h-[24.971px] leading-[0] relative shrink-0 text-[10px] text-black text-center w-[241.685px]" data-node-id="1:18717" style={{ fontVariationSettings: '"wdth" 100' }}>
                            <span className="leading-[14.269px] text-[#1f2430]">By ticking this box, you agree to our</span>
                            <span className="leading-[14.269px]">{` `}</span>
                            <span className="leading-[14.269px] text-[#1f2430]">Terms and conditions and private policy</span>
                          </p>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[7.135px] items-center left-[20.51px] top-[542.23px]" data-node-id="1:18718">
                        <div className="bg-[#3a3a3a] content-stretch flex flex-col items-center px-[130.207px] py-[13.377px] relative rounded-[6px] shrink-0 w-[305.005px]" data-node-id="1:18719" data-name="signup">
                          <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="1:18720" style={{ fontVariationSettings: '"wdth" 100' }}>
                            <p className="leading-[14.269px]">Sign Up</p>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[0.892px] items-start relative shrink-0" data-node-id="1:18721" data-name="Sign in">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18722" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Already have an account?
                          </p>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18723">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18724" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Sign in
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[7.135px] items-center left-[calc(25%+43.7px)] top-[631.41px]" data-node-id="1:18725" data-name="Facebook google, apple">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18726">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18727" style={{ fontVariationSettings: '"wdth" 100' }}>
                            or sign in using
                          </p>
                        </div>
                        <div className="content-stretch flex gap-[10.702px] items-start relative shrink-0" data-node-id="1:18728" data-name="Facebook google, apple">
                          <div className="relative shrink-0 size-[14.269px]" data-node-id="1:18729" data-name="akar-icons:facebook-fill">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsFacebookFill1} />
                          </div>
                          <div className="relative shrink-0 size-[14.269px]" data-node-id="1:18731" data-name="akar-icons:google-contained-fill">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsGoogleContainedFill1} />
                          </div>
                          <div className="bg-[#3a3a3a] overflow-clip relative rounded-[16px] shrink-0 size-[14.269px]" data-node-id="1:18733">
                            <div className="absolute left-[0.89px] size-[10.702px] top-[0.89px]" data-node-id="1:18734" data-name="ant-design:apple-filled">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAntDesignAppleFilled1} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white border-[0.892px] border-black border-solid h-[752.702px] overflow-clip relative rounded-[16px] shrink-0 w-[347.813px]" data-node-id="1:18736" data-name="Log in">
                      <div className="absolute content-stretch flex flex-col gap-[7.135px] items-start left-[20.51px] top-[137.34px]" data-node-id="1:18738" data-name="create account">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18739">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[26.755px] relative shrink-0 text-[#1f2430] text-[20px] text-center whitespace-nowrap" data-node-id="1:18740" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Welcome Back
                          </p>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18741">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18742" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Fill in your email and password to continue
                          </p>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[21.404px] items-start left-[20.51px] top-[228.31px]" data-node-id="1:18743" data-name="input firld">
                        <div className="content-stretch flex flex-col gap-[7.135px] items-start relative shrink-0" data-node-id="1:18744">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18745">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18746" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Email Address
                            </p>
                          </div>
                          <div className="border-[#3a3a3a] border-[0.892px] border-solid content-stretch flex items-start pl-[8.918px] pr-[163.204px] py-[12.486px] relative rounded-[6px] shrink-0" data-node-id="1:18747">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18748" style={{ fontVariationSettings: '"wdth" 100' }}>
                              nwaezeken@gmail.com
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[7.135px] items-start relative shrink-0" data-node-id="1:18749">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18750">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18751" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Password
                            </p>
                          </div>
                          <div className="border-[#3a3a3a] border-[0.892px] border-solid content-stretch flex gap-[8.918px] items-start pl-[8.918px] pr-[239.901px] py-[12.486px] relative rounded-[6px] shrink-0" data-node-id="1:18752">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18753" style={{ fontVariationSettings: '"wdth" 100' }}>
                              **********
                            </p>
                            <div className="absolute left-[271.11px] size-[12.486px] top-[11.59px]" data-node-id="1:18754" data-name="vuesax/linear/eye-slash">
                              <div className="absolute contents inset-[0.01%_0_-0.01%_0]" data-node-id="1:18755" data-name="vuesax/linear/eye-slash">
                                <div className="absolute inset-[0.01%_0_-0.01%_0]" data-node-id="1:18756" data-name="eye-slash">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash2} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[7.135px] items-center left-[calc(25%+43.7px)] top-[631.41px]" data-node-id="1:18764" data-name="Facebook google, apple">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18765">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18766" style={{ fontVariationSettings: '"wdth" 100' }}>
                            or log in using
                          </p>
                        </div>
                        <div className="content-stretch flex gap-[10.702px] items-start relative shrink-0" data-node-id="1:18767" data-name="Facebook google, apple">
                          <div className="relative shrink-0 size-[14.269px]" data-node-id="1:18768" data-name="akar-icons:facebook-fill">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsFacebookFill2} />
                          </div>
                          <div className="relative shrink-0 size-[14.269px]" data-node-id="1:18770" data-name="akar-icons:google-contained-fill">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAkarIconsGoogleContainedFill2} />
                          </div>
                          <div className="bg-[#3a3a3a] overflow-clip relative rounded-[16px] shrink-0 size-[14.269px]" data-node-id="1:18772">
                            <div className="absolute left-[0.89px] size-[10.702px] top-[0.89px]" data-node-id="1:18773" data-name="ant-design:apple-filled">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAntDesignAppleFilled2} />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[7.135px] items-center left-[20.51px] top-[542.23px]" data-node-id="1:18775">
                        <div className="bg-[#3a3a3a] content-stretch flex flex-col items-center px-[130.207px] py-[13.377px] relative rounded-[6px] shrink-0 w-[305.005px]" data-node-id="1:18776" data-name="log in">
                          <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap" data-node-id="1:18777" style={{ fontVariationSettings: '"wdth" 100' }}>
                            <p className="leading-[14.269px]">Log in</p>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[0.892px] items-start relative shrink-0" data-node-id="1:18778" data-name="Sign in">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18779" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Already have an account?
                          </p>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18780">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18781" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Sign Up
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex gap-[100.776px] items-start left-[20.51px] top-[377.24px]" data-node-id="1:18782">
                        <div className="content-stretch flex gap-[3.567px] items-center relative shrink-0" data-node-id="1:18783">
                          <div className="border-[#3a3a3a] border-[0.892px] border-solid relative rounded-[6px] shrink-0 size-[12.486px]" data-node-id="1:18784" data-name="Checkbox" />
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="1:18785" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Remember password
                          </p>
                        </div>
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="1:18786" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Forgot Password?
                        </p>
                      </div>
                    </div>
                    <div className="bg-white border-[0.892px] border-black border-solid h-[752.702px] overflow-clip relative rounded-[16px] shrink-0 w-[347.813px]" data-node-id="1:18787" data-name="Forgot password">
                      <div className="absolute content-stretch flex flex-col gap-[7.135px] items-start left-[20.51px] top-[137.34px]" data-node-id="1:18789" data-name="create account">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18790">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[26.755px] relative shrink-0 text-[#1f2430] text-[20px] text-center whitespace-nowrap" data-node-id="1:18791" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Forgot Password
                          </p>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18792">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18793" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Enter your email address
                          </p>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col items-start left-[20.51px] top-[228.31px]" data-node-id="1:18794" data-name="input firld">
                        <div className="content-stretch flex flex-col gap-[7.135px] items-start relative shrink-0" data-node-id="1:18795">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18796">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18797" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Email Address
                            </p>
                          </div>
                          <div className="border-[#3a3a3a] border-[0.892px] border-solid content-stretch flex items-start pl-[8.918px] pr-[163.204px] py-[12.486px] relative rounded-[6px] shrink-0" data-node-id="1:18798">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18799" style={{ fontVariationSettings: '"wdth" 100' }}>
                              nwaezeken@gmail.com
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[7.135px] items-center left-[20.51px] top-[346.03px]" data-node-id="1:18800">
                        <div className="bg-[#3a3a3a] content-stretch flex flex-col items-center px-[130.207px] py-[13.377px] relative rounded-[6px] shrink-0 w-[305.005px]" data-node-id="1:18801" data-name="log in">
                          <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap" data-node-id="1:18802" style={{ fontVariationSettings: '"wdth" 100' }}>
                            <p className="leading-[14.269px]">Send OTP</p>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[0.892px] items-start relative shrink-0" data-node-id="1:18803" data-name="Sign in">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18804" style={{ fontVariationSettings: '"wdth" 100' }}>{`Remember password? Back to `}</p>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18805">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18806" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Sign in
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white border-[0.892px] border-black border-solid h-[752.702px] overflow-clip relative rounded-[16px] shrink-0 w-[347.813px]" data-node-id="1:18807" data-name="OTP Verification">
                      <div className="absolute content-stretch flex flex-col gap-[7.135px] items-start left-[20.51px] top-[107.02px]" data-node-id="1:18809" data-name="create account">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18810">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[26.755px] relative shrink-0 text-[#1f2430] text-[20px] text-center whitespace-nowrap" data-node-id="1:18811" style={{ fontVariationSettings: '"wdth" 100' }}>
                            OTP Verification
                          </p>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18812">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] text-center whitespace-nowrap" data-node-id="1:18813" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Enter the 6 digit numbers sent to your email
                          </p>
                        </div>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[7.135px] items-center left-[20.51px] top-[346.03px]" data-node-id="1:18814">
                        <div className="bg-[#3a3a3a] content-stretch flex flex-col items-center px-[130.207px] py-[13.377px] relative rounded-[6px] shrink-0 w-[305.005px]" data-node-id="1:18815" data-name="log in">
                          <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap" data-node-id="1:18816" style={{ fontVariationSettings: '"wdth" 100' }}>
                            <p className="leading-[14.269px]">Send OTP</p>
                          </div>
                        </div>
                        <div className="content-stretch flex gap-[0.892px] items-start relative shrink-0" data-node-id="1:18817" data-name="Sign in">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18818" style={{ fontVariationSettings: '"wdth" 100' }}>{`Remember password? Back to `}</p>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18819">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.269px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18820" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Sign in
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="[word-break:break-word] absolute content-stretch flex font-['Roboto'] font-normal items-start leading-[14.269px] left-[calc(25%-4.46px)] text-[#1f2430] text-[12px] top-[256.85px] whitespace-nowrap" data-node-id="1:18821">
                        <p className="relative shrink-0" data-node-id="1:18822" style={{ fontVariationSettings: '"wdth" 100' }}>{`If you didn’t receive code, `}</p>
                        <p className="relative shrink-0" data-node-id="1:18823" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Resend
                        </p>
                      </div>
                      <div className="absolute content-stretch flex gap-[26.755px] items-start left-[20.51px] top-[217.61px]" data-node-id="1:18824">
                        <div className="border-[#3a3a3a] border-[0.892px] border-solid overflow-clip relative shrink-0 size-[28.538px]" data-node-id="1:18825">
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[14.269px] left-[9.81px] text-[#1f2430] text-[12px] top-[6.24px] whitespace-nowrap" data-node-id="1:18826" style={{ fontVariationSettings: '"wdth" 100' }}>
                            2
                          </p>
                        </div>
                        <div className="border-[#3a3a3a] border-[0.892px] border-solid overflow-clip relative shrink-0 size-[28.538px]" data-node-id="1:18827">
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[14.269px] left-[9.81px] text-[#1f2430] text-[12px] top-[6.24px] whitespace-nowrap" data-node-id="1:18828" style={{ fontVariationSettings: '"wdth" 100' }}>
                            2
                          </p>
                        </div>
                        <div className="border-[#3a3a3a] border-[0.892px] border-solid overflow-clip relative shrink-0 size-[28.538px]" data-node-id="1:18829">
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[14.269px] left-[9.81px] text-[#1f2430] text-[12px] top-[6.24px] whitespace-nowrap" data-node-id="1:18830" style={{ fontVariationSettings: '"wdth" 100' }}>
                            2
                          </p>
                        </div>
                        <div className="border-[#3a3a3a] border-[0.892px] border-solid overflow-clip relative shrink-0 size-[28.538px]" data-node-id="1:18831">
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[14.269px] left-[9.81px] text-[#1f2430] text-[12px] top-[6.24px] whitespace-nowrap" data-node-id="1:18832" style={{ fontVariationSettings: '"wdth" 100' }}>
                            2
                          </p>
                        </div>
                        <div className="border-[#3a3a3a] border-[0.892px] border-solid overflow-clip relative shrink-0 size-[28.538px]" data-node-id="1:18833">
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[14.269px] left-[9.81px] text-[#1f2430] text-[12px] top-[6.24px] whitespace-nowrap" data-node-id="1:18834" style={{ fontVariationSettings: '"wdth" 100' }}>
                            2
                          </p>
                        </div>
                        <div className="border-[#3a3a3a] border-[0.892px] border-solid overflow-clip relative shrink-0 size-[28.538px]" data-node-id="1:18835">
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[14.269px] left-[9.81px] text-[#1f2430] text-[12px] top-[6.24px] whitespace-nowrap" data-node-id="1:18836" style={{ fontVariationSettings: '"wdth" 100' }}>
                            2
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full" data-node-id="1:18837">
                <div className="content-stretch flex flex-wrap gap-[48px] items-center justify-center xl:justify-start relative shrink-0 w-full" data-node-id="1:18838">
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-clip relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:18839" data-name="k">
                    <div className="absolute bg-[#cfcfcf] content-stretch flex gap-[8.913px] items-start left-[20.5px] pl-[10.696px] pr-[217.488px] py-[8.022px] rounded-[6px] top-[60.61px]" data-node-id="1:18841">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] text-center whitespace-nowrap" data-node-id="1:18842" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search services
                      </p>
                      <div className="-translate-y-1/2 absolute left-[284.34px] size-[10.696px] top-[calc(50%+0.63px)]" data-node-id="1:18843" data-name="vuesax/linear/search-normal">
                        <div className="absolute contents inset-0" data-node-id="1:18844" data-name="vuesax/linear/search-normal">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal1} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-[#3a3a3a] h-[81.112px] left-[20.5px] overflow-clip rounded-[6px] top-[112.31px] w-[303.949px]" data-node-id="1:18849">
                      <div className="absolute left-[-32.98px] size-[108.744px] top-[41px]" data-node-id="1:18850">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse4} />
                      </div>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[26.74px] left-[10.7px] text-[20px] text-white top-[22.28px] whitespace-nowrap" data-node-id="1:18851" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Hello Ken
                      </p>
                      <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[14.262px] left-[10.7px] text-[10px] text-white top-[45.46px] whitespace-nowrap" data-node-id="1:18852" style={{ fontVariationSettings: '"wdth" 100' }}>
                        We trust you are having a great time
                      </p>
                      <div className="absolute left-[229.97px] size-[108.744px] top-[-55.26px]" data-node-id="1:18853">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse4} />
                      </div>
                      <div className="absolute left-[267.4px] size-[21.392px] top-[30.31px]" data-node-id="1:18854" data-name="vuesax/linear/notification">
                        <div className="absolute contents inset-0" data-node-id="1:18855" data-name="vuesax/linear/notification">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearNotification1} />
                        </div>
                      </div>
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[14.262px] left-[20.5px] text-[#1f2430] text-[12px] top-[331.58px] whitespace-nowrap" data-node-id="1:18861" style={{ fontVariationSettings: '"wdth" 100' }}>
                      What would you like to do
                    </p>
                    <div className="absolute content-stretch flex flex-col gap-[21.392px] items-end left-[20.5px] top-[356.54px]" data-node-id="1:18862">
                      <div className="content-stretch flex gap-[20.501px] items-start relative shrink-0" data-node-id="1:18863">
                        <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.783px_4.457px_0px_#00000026] shrink-0 size-[141.724px]" data-node-id="1:18864" data-name="customer care">
                          <div className="absolute content-stretch flex items-start left-[6.24px] p-[5.348px] top-[14.26px]" data-node-id="1:18865" data-name="healthicons:call-centre">
                            <div className="h-[32.09px] relative shrink-0 w-[32.088px]" data-node-id="1:18866" data-name="Group">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup25} />
                            </div>
                          </div>
                          <div className="absolute content-stretch flex items-start left-[10.7px] top-[62.39px]" data-node-id="1:18869">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:18870" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Customer Care
                            </p>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[8.856px] left-[10.7px] text-[#1f2430] text-[10px] top-[81.11px] w-[113.201px]" data-node-id="1:18871" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Our customer care service line is available from 8 -9pm week days and 9 - 5 weekends - tap to call us today
                          </p>
                        </div>
                        <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.783px_4.457px_0px_#00000026] shrink-0 size-[141.724px]" data-node-id="1:18872">
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[14.262px] left-[10.7px] text-[#1f2430] text-[14px] top-[59.72px] whitespace-nowrap" data-node-id="1:18873" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Send a package
                          </p>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[8.856px] left-[10.7px] text-[#1f2430] text-[10px] top-[79.33px] w-[113.201px]" data-node-id="1:18874" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Request for a driver to pick up or deliver your package for you
                          </p>
                          <div className="absolute h-[30.045px] left-[10.7px] top-[24.07px] w-[35.8px]" data-node-id="1:18875" data-name="codicon:package">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCodiconPackage1} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[19.61px] items-start relative shrink-0" data-node-id="1:18877">
                        <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.783px_4.457px_0px_#00000026] shrink-0 size-[141.724px]" data-node-id="1:18878" data-name="fund wallet">
                          <div className="absolute h-[32.98px] left-[10.7px] top-[20.5px] w-[30.434px]" data-node-id="1:18879" data-name="healthicons:call-centre">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHealthiconsCallCentre1} />
                          </div>
                          <div className="absolute content-stretch flex items-start left-[10.7px] top-[62.39px]" data-node-id="1:18881">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:18882" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Fund your wallet
                            </p>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[8.856px] left-[10.7px] text-[#1f2430] text-[10px] top-[81.11px] w-[113.201px]" data-node-id="1:18883" style={{ fontVariationSettings: '"wdth" 100' }}>
                            To fund your wallet is as easy as ABC, make use of our fast technology and top-up your wallet today
                          </p>
                        </div>
                        <div className="bg-[#3a3a3a] overflow-clip relative rounded-[6px] shrink-0 size-[141.724px]" data-node-id="1:18884" data-name="driver">
                          <div className="absolute content-stretch flex items-start left-[10.7px] top-[62.39px]" data-node-id="1:18885">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="1:18886" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Book a Rider
                            </p>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[8.856px] left-[10.7px] text-[10px] text-white top-[81.11px] w-[113.201px]" data-node-id="1:18887" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Search for available driver within your area
                          </p>
                          <div className="absolute inset-[17.61%_62.8%_61.64%_7.55%]" data-node-id="1:18888" data-name="Vector">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector255} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[19.61px] items-start relative shrink-0" data-node-id="1:18889">
                        <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.783px_4.457px_0px_#00000026] shrink-0 size-[141.724px]" data-node-id="1:18890" data-name="fund wallet">
                          <div className="absolute content-stretch flex items-start left-[10.7px] top-[62.39px]" data-node-id="1:18891">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:18892" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Enroll as a Rider
                            </p>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[8.856px] left-[10.7px] text-[#1f2430] text-[10px] top-[81.11px] w-[113.201px]" data-node-id="1:18893" style={{ fontVariationSettings: '"wdth" 100' }}>
                            A chance for you to earn as you become one of our delivery agents, enroll and get the necessary trainings from our crew to get started.
                          </p>
                          <div className="absolute inset-[13.21%_68.83%_59.75%_7.55%]" data-node-id="1:18894" data-name="Vector">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector256} />
                          </div>
                        </div>
                        <div className="bg-[#f2f2f2] overflow-clip relative rounded-[6px] shadow-[0px_1.783px_4.457px_0px_#00000026] shrink-0 size-[141.724px]" data-node-id="1:18895" data-name="fund wallet">
                          <div className="absolute content-stretch flex items-start left-[10.7px] top-[62.39px]" data-node-id="1:18896">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:18897" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Refer and earn
                            </p>
                          </div>
                          <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[8.856px] left-[10.7px] text-[#1f2430] text-[10px] top-[81.11px] w-[113.201px]" data-node-id="1:18898" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Refer a friend to our platform and stand the chance of winning lots of goodies plus free delivery
                          </p>
                          <div className="absolute left-[10.7px] size-[37.437px] top-[20.5px]" data-node-id="1:18899" data-name="carbon:two-person-lift">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift2} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[207.684px] items-center left-[21.39px] top-[228.18px]" data-node-id="1:18903">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18904" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Special for you
                      </p>
                      <div className="relative shrink-0 size-[12.479px]" data-node-id="1:18905" data-name="vuesax/linear/arrow-square-right">
                        <div className="absolute contents inset-[0.01%_0_-0.01%_0]" data-node-id="1:18906" data-name="vuesax/linear/arrow-square-right">
                          <div className="absolute inset-[0.02%_0_-0.02%_0]" data-node-id="1:18907" data-name="arrow-square-right">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight1} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[10.696px] items-start left-[20.5px] overflow-x-auto overflow-y-clip top-[248.69px] w-[304.84px]" data-node-id="1:18911" data-name="ads">
                      <div className="border-[#3a3a3a] border-[0.891px] border-solid h-[57.046px] overflow-clip relative rounded-[6px] shrink-0 w-[147.963px]" data-node-id="1:18912">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame50} />
                        </div>
                        <div className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[0] left-[4.46px] text-[10px] text-white top-[15.15px] w-[62.394px]" data-node-id="1:18913" style={{ fontVariationSettings: '"wdth" 100' }}>
                          <p className="leading-[14.262px] mb-0">Tech Meetup</p>
                          <p className="leading-[14.262px]">coming soon</p>
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[6.261px] left-[103.4px] text-[10px] text-white top-[46.35px] whitespace-nowrap" data-node-id="1:18914" style={{ fontVariationSettings: '"wdth" 100' }}>
                          www.techmeetup
                        </p>
                      </div>
                      <div className="border-[#3a3a3a] border-[0.891px] border-solid h-[57.046px] overflow-clip relative rounded-[6px] shrink-0 w-[147.963px]" data-node-id="1:18915">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame51} />
                        </div>
                        <div className="absolute bg-[#3a3a3a] content-stretch flex items-start left-[37.44px] opacity-70 p-[2.674px] rounded-[16px] top-[8.91px]" data-node-id="1:18916">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-center w-[62.394px]" data-node-id="1:18917" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Love Revolution
                          </p>
                        </div>
                      </div>
                      <div className="border-[#3a3a3a] border-[0.891px] border-solid h-[57.046px] relative rounded-[6px] shrink-0 w-[147.963px]" data-node-id="1:18918">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame52} />
                        </div>
                      </div>
                      <div className="border-[#3a3a3a] border-[0.891px] border-solid h-[57.046px] overflow-clip relative rounded-[6px] shrink-0 w-[147.963px]" data-node-id="1:18919">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame53} />
                        </div>
                        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[14.262px] left-[21.48px] text-[10px] text-center text-white top-[23.18px] whitespace-nowrap" data-node-id="1:18920" style={{ fontVariationSettings: '"wdth" 100' }}>
                          The
                        </p>
                        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[14.262px] left-[119.01px] text-[10px] text-center text-white top-[23.18px] whitespace-nowrap" data-node-id="1:18921" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Genius
                        </p>
                      </div>
                      <div className="border-[#3a3a3a] border-[0.891px] border-solid h-[57.046px] overflow-clip relative rounded-[6px] shrink-0 w-[147.963px]" data-node-id="1:18922">
                        <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[6px]">
                          <div className="absolute bg-[#ec8000] inset-0 rounded-[6px]" />
                          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgFrame54} />
                        </div>
                        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Roboto'] font-normal leading-[14.262px] left-[72.35px] text-[#1f2430] text-[10px] text-center top-[20.5px] whitespace-nowrap" data-node-id="1:18923" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Cooked Up
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-x-clip overflow-y-auto relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:18924" data-name="Send a package">
                    <div className="absolute bg-white h-[96.265px] left-[-0.89px] overflow-clip shadow-[0px_1.783px_4.457px_0px_#00000026] top-[-0.89px] w-[347.625px]" data-node-id="1:18925">
                      <div className="absolute content-stretch flex gap-[80.221px] items-center left-[21.39px] top-[58.83px]" data-node-id="1:18927">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="1:18928">
                          <div className="-scale-y-100 flex-none rotate-180">
                            <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:18929" data-name="vuesax/linear/arrow-square-right">
                                <div className="col-1 ml-0 mt-0 relative row-1 size-[21.392px]" data-node-id="1:18930" data-name="arrow-square-right">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight2} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18934">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#717784] text-[14px] whitespace-nowrap" data-node-id="1:18935" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Send a package
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[7.131px] items-start left-[20.5px] top-[133.7px]" data-node-id="1:18936">
                      <div className="relative shrink-0 size-[14.262px]" data-node-id="1:18937">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame60} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18939" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Origin Details
                      </p>
                    </div>
                    <div className="absolute content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start left-[20.5px] top-[155.09px] w-[304.84px]" data-node-id="1:18940">
                      <div className="bg-white h-[28.523px] relative shrink-0 w-[304.84px]" data-node-id="1:18941" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[7.13px] top-[calc(50%-0.89px)]" data-node-id="1:18942">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:18943" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Address
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start left-[20.5px] top-[322.67px] w-[304.84px]" data-node-id="1:18944">
                      <div className="bg-white h-[28.523px] relative shrink-0 w-[304.84px]" data-node-id="1:18945" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[7.13px] top-[calc(50%-0.89px)]" data-node-id="1:18946">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:18947" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Address
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start left-[20.5px] top-[187.18px] w-[304.84px]" data-node-id="1:18948">
                      <div className="bg-white h-[28.523px] relative shrink-0 w-[304.84px]" data-node-id="1:18949" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[7.13px] top-[calc(50%-0.89px)]" data-node-id="1:18950">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:18951" style={{ fontVariationSettings: '"wdth" 100' }}>
                          State,Country
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start left-[20.5px] top-[354.76px] w-[304.84px]" data-node-id="1:18952">
                      <div className="bg-white h-[28.523px] relative shrink-0 w-[304.84px]" data-node-id="1:18953" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[7.13px] top-[calc(50%-0.89px)]" data-node-id="1:18954">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:18955" style={{ fontVariationSettings: '"wdth" 100' }}>
                          State,Country
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start left-[20.5px] top-[219.27px] w-[304.84px]" data-node-id="1:18956">
                      <div className="bg-white h-[28.523px] relative shrink-0 w-[304.84px]" data-node-id="1:18957" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[7.13px] top-[calc(50%-0.89px)]" data-node-id="1:18958">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:18959" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Phone number
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start left-[20.5px] top-[386.84px] w-[304.84px]" data-node-id="1:18960">
                      <div className="bg-white h-[28.523px] relative shrink-0 w-[304.84px]" data-node-id="1:18961" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[7.13px] top-[calc(50%-0.89px)]" data-node-id="1:18962">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:18963" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Phone number
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start left-[20.5px] top-[251.36px] w-[304.84px]" data-node-id="1:18964">
                      <div className="bg-white h-[28.523px] relative shrink-0 w-[304.84px]" data-node-id="1:18965" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[7.13px] top-[calc(50%-0.89px)]" data-node-id="1:18966">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:18967" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Others
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start left-[20.5px] top-[418.93px] w-[304.84px]" data-node-id="1:18968">
                      <div className="bg-white h-[28.523px] relative shrink-0 w-[304.84px]" data-node-id="1:18969" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[7.13px] top-[calc(50%-0.89px)]" data-node-id="1:18970">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:18971" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Others
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start left-[20.5px] top-[518.76px] w-[304.84px]" data-node-id="1:18972">
                      <div className="bg-white h-[28.523px] relative shrink-0 w-[304.84px]" data-node-id="1:18973" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[7.13px] top-[calc(50%-0.89px)]" data-node-id="1:18974">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:18975" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Name of item
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start left-[20.5px] top-[554.42px] w-[304.84px]" data-node-id="1:18976">
                      <div className="bg-white h-[28.523px] relative shrink-0 w-[304.84px]" data-node-id="1:18977" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[7.13px] top-[calc(50%-0.89px)]" data-node-id="1:18978">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:18979" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Weight of item(kg)
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start left-[20.5px] top-[590.07px] w-[304.84px]" data-node-id="1:18980">
                      <div className="bg-white h-[28.523px] relative shrink-0 w-[304.84px]" data-node-id="1:18981" />
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[7.13px] top-[calc(50%-0.89px)]" data-node-id="1:18982">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:18983" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Is the item breakable
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[7.131px] items-center left-[20.5px] top-[303.95px]" data-node-id="1:18984">
                      <div className="h-[11.402px] relative shrink-0 w-[7.131px]" data-node-id="1:18985">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame59} />
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:18987" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Destination Details
                      </p>
                    </div>
                    <div className="absolute content-stretch flex gap-[5.348px] items-center left-[20.5px] top-[461.72px]" data-node-id="1:18988">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18989" data-name="vuesax/linear/add-square">
                        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:18990" data-name="vuesax/linear/add-square">
                          <div className="col-1 ml-0 mt-0 relative row-1 size-[12.479px]" data-node-id="1:18991" data-name="add-square">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAddSquare} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:18996">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:18997" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Add destination
                        </p>
                      </div>
                    </div>
                    <p className="[word-break:break-word] absolute font-['Roboto'] font-medium leading-[14.262px] left-[20.5px] text-[#1f2430] text-[12px] top-[497.37px] whitespace-nowrap" data-node-id="1:18998" style={{ fontVariationSettings: '"wdth" 100' }}>
                      Package Details
                    </p>
                    <div className="absolute content-stretch flex items-start left-[20.5px] top-[639.99px]" data-node-id="1:18999">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:19000" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Select delivery type
                      </p>
                    </div>
                    <div className="absolute bg-[#3a3a3a] content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col h-[66.851px] items-start left-[20.5px] rounded-[6px] top-[668.51px] w-[141.724px]" data-node-id="1:19001">
                      <div className="-translate-x-1/2 absolute content-stretch flex h-[44.567px] items-center justify-center left-[calc(50%+0.45px)] top-[11.59px] w-[85.569px]" data-node-id="1:19002">
                        <div className="absolute content-stretch flex flex-col gap-[8.913px] items-center left-0 top-0" data-node-id="1:19003">
                          <div className="content-stretch flex items-start justify-center relative shrink-0" data-node-id="1:19004" data-name="vuesax/linear/clock">
                            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:19005" data-name="vuesax/linear/clock">
                              <div className="col-1 ml-0 mt-0 relative row-1 size-[21.392px]" data-node-id="1:19006" data-name="clock">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock} />
                              </div>
                            </div>
                          </div>
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="1:19010" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Instant delivery
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col h-[66.851px] items-start left-[calc(50%+10.7px)] rounded-[6px] top-[668.51px] w-[141.724px]" data-node-id="1:19011">
                      <div className="-translate-x-1/2 absolute content-stretch flex h-[44.567px] items-center justify-center left-[calc(50%+0.45px)] top-[11.59px] w-[85.569px]" data-node-id="1:19012">
                        <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[8.913px] items-center left-[calc(50%+0.45px)] top-[calc(50%+0.24px)]" data-node-id="1:19013">
                          <div className="flex items-center justify-center relative shrink-0" data-node-id="1:19014">
                            <div className="-scale-y-100 flex-none rotate-180">
                              <div className="content-stretch flex flex-col gap-[0.313px] items-center relative">
                                <div className="relative shrink-0 size-[21.392px]" data-node-id="1:19015" data-name="simple-line-icons:calender">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSimpleLineIconsCalender} />
                                </div>
                                <div className="content-stretch flex items-start justify-center relative shrink-0" data-node-id="1:19017" data-name="vuesax/linear/clock">
                                  <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:19018" data-name="vuesax/linear/clock">
                                    <div className="col-1 ml-0 mt-0 relative row-1 size-[0.752px]" data-node-id="1:19019" data-name="clock">
                                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock1} />
                                    </div>
                                  </div>
                                </div>
                                <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[0.501px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19023" style={{ fontVariationSettings: '"wdth" 100' }}>
                                  Schedule delivery
                                </p>
                              </div>
                            </div>
                          </div>
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="1:19024" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Scheduled delivery
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex flex-col gap-[7.131px] items-center left-[20.5px] top-[767.45px]" data-node-id="1:19025">
                      <div className="bg-[#3a3a3a] content-stretch flex flex-col items-center px-[130.136px] py-[13.37px] relative rounded-[6px] shrink-0 w-[304.84px]" data-node-id="1:19026" data-name="log in">
                        <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap" data-node-id="1:19027" style={{ fontVariationSettings: '"wdth" 100' }}>
                          <p className="leading-[14.262px]">Log in</p>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[0.891px] items-start relative shrink-0" data-node-id="1:19028" data-name="Sign in">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="1:19029" style={{ fontVariationSettings: '"wdth" 100' }}>{`Remember password? Back to `}</p>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19030">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:19031" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Sign in
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-clip relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:19032" data-name="wallet">
                    <div className="absolute bg-white h-[96.265px] left-[-0.89px] overflow-clip shadow-[0px_1.783px_4.457px_0px_#00000026] top-[-0.89px] w-[347.625px]" data-node-id="1:19034">
                    </div>
                    <div className="absolute content-stretch flex gap-[90.026px] items-center left-[20.5px] top-[127.46px]" data-node-id="1:19036" data-name="profilr">
                      <div className="content-stretch flex gap-[10.696px] items-center relative shrink-0" data-node-id="1:19037">
                        <div className="border-[#cfcfcf] border-[0.891px] border-solid relative rounded-[9999px] shrink-0 size-[53.481px]" data-node-id="1:19038">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame83} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.565px] items-start relative shrink-0" data-node-id="1:19039">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19040">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19041" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Ken Nwaeze
                            </p>
                          </div>
                          <div className="content-stretch flex gap-[3.565px] items-start relative shrink-0" data-node-id="1:19042">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19043">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19044" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Current balance:
                              </p>
                            </div>
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19045">
                              <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19046" style={{ fontVariationSettings: '"wdth" 100' }}>
                                N10,712:00
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19047" data-name="vuesax/linear/eye-slash">
                        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:19048" data-name="vuesax/linear/eye-slash">
                          <div className="col-1 ml-0 mt-0 relative row-1 size-[12.479px]" data-node-id="1:19049" data-name="eye-slash">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash3} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-[#cfcfcf] content-stretch flex flex-col items-start left-[20.5px] px-[42.785px] py-[8.913px] rounded-[6px] top-[221.05px]" data-node-id="1:19057" data-name="top up">
                      <div className="content-stretch flex flex-col gap-[10.696px] items-center relative shrink-0" data-node-id="1:19058">
                        <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19059" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Top Up
                        </p>
                        <div className="content-stretch flex gap-[44.567px] items-end relative shrink-0" data-node-id="1:19060">
                          <div className="content-stretch flex flex-col gap-[3.565px] items-center relative shrink-0" data-node-id="1:19061">
                            <div className="h-[42.785px] relative shrink-0 w-[44.058px]" data-node-id="1:19062">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame101} />
                            </div>
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19064">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19065" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Bank
                              </p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col gap-[3.565px] items-center relative shrink-0" data-node-id="1:19066">
                            <div className="relative shrink-0 size-[42.785px]" data-node-id="1:19067">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame102} />
                            </div>
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19069">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19070" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Transfer
                              </p>
                            </div>
                          </div>
                          <div className="content-stretch flex flex-col gap-[3.565px] items-center relative shrink-0" data-node-id="1:19071">
                            <div className="bg-[#3a3a3a] content-stretch flex flex-col items-start px-[12.479px] py-[14.262px] relative rounded-[9999px] shrink-0" data-node-id="1:19072">
                              <div className="h-[13.37px] relative shrink-0 w-[17.827px]" data-node-id="1:19073" data-name="bi:credit-card-2-back-fill">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBiCreditCard2BackFill} />
                              </div>
                            </div>
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19075">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19076" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Card
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex items-start left-[21.39px] top-[364.56px]" data-node-id="1:19077">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[17.827px] relative shrink-0 text-[#1f2430] text-[18px] whitespace-nowrap" data-node-id="1:19078" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Transaction History
                      </p>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[3.565px] top-[403.78px] w-[304.84px]" data-node-id="1:19079">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19080">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19081" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Delivery fee
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19082">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19083" style={{ fontVariationSettings: '"wdth" 100' }}>
                          July 7, 2022
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19084">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-right whitespace-nowrap" data-node-id="1:19085" style={{ fontVariationSettings: '"wdth" 100' }}>
                          -N3,000.00
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[3.565px] top-[453.7px] w-[304.84px]" data-node-id="1:19086">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19087">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19088" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Delivery fee
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19089">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19090" style={{ fontVariationSettings: '"wdth" 100' }}>
                          July 7, 2022
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19091">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-right whitespace-nowrap" data-node-id="1:19092" style={{ fontVariationSettings: '"wdth" 100' }}>
                          -N2,000.00
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[3.565px] top-[503.61px] w-[304.84px]" data-node-id="1:19093">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19094">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19095" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Top up
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19096">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19097" style={{ fontVariationSettings: '"wdth" 100' }}>
                          July 28, 2022
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19098">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-right whitespace-nowrap" data-node-id="1:19099" style={{ fontVariationSettings: '"wdth" 100' }}>
                          N10,000.00
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[3.565px] top-[553.53px] w-[304.84px]" data-node-id="1:19100">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19101">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19102" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Delivery fee
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19103">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19104" style={{ fontVariationSettings: '"wdth" 100' }}>
                          July 25, 2022
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19105">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-right whitespace-nowrap" data-node-id="1:19106" style={{ fontVariationSettings: '"wdth" 100' }}>
                          -N2,000.00
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[3.565px] top-[603.44px] w-[304.84px]" data-node-id="1:19107">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19108">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19109" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Top up
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19110">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19111" style={{ fontVariationSettings: '"wdth" 100' }}>
                          July 25, 2022
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19112">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-right whitespace-nowrap" data-node-id="1:19113" style={{ fontVariationSettings: '"wdth" 100' }}>
                          N5,000.00
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[3.565px] top-[653.36px] w-[304.84px]" data-node-id="1:19114">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19115">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19116" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Delivery fee
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19117">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19118" style={{ fontVariationSettings: '"wdth" 100' }}>
                          July 17, 2022
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19119">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-right whitespace-nowrap" data-node-id="1:19120" style={{ fontVariationSettings: '"wdth" 100' }}>
                          -N4,000.00
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[3.565px] top-[703.27px] w-[304.84px]" data-node-id="1:19121">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19122">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19123" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Delivery fee
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19124">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19125" style={{ fontVariationSettings: '"wdth" 100' }}>
                          July 10, 2022
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19126">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-right whitespace-nowrap" data-node-id="1:19127" style={{ fontVariationSettings: '"wdth" 100' }}>
                          -N12,000.00
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[3.565px] top-[753.19px] w-[304.84px]" data-node-id="1:19128">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19129">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19130" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Delivery fee
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19131">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19132" style={{ fontVariationSettings: '"wdth" 100' }}>
                          July 7, 2022
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19133">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-right whitespace-nowrap" data-node-id="1:19134" style={{ fontVariationSettings: '"wdth" 100' }}>
                          -N2,000.00
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[3.565px] top-[803.1px] w-[304.84px]" data-node-id="1:19135">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19136">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19137" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Top up
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19138">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19139" style={{ fontVariationSettings: '"wdth" 100' }}>
                          July 7, 2022
                        </p>
                      </div>
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19140">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-right whitespace-nowrap" data-node-id="1:19141" style={{ fontVariationSettings: '"wdth" 100' }}>
                          N20,000.00
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[110.527px] items-center left-[21.39px] top-[57.94px]" data-node-id="1:19142">
                      <div className="flex items-center justify-center relative shrink-0" data-node-id="1:19143">
                        <div className="-scale-y-100 flex-none rotate-180">
                          <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:19144" data-name="vuesax/linear/arrow-square-right">
                              <div className="col-1 ml-0 mt-0 relative row-1 size-[21.392px]" data-node-id="1:19145" data-name="arrow-square-right">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight2} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="1:19149">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#717784] text-[14px] whitespace-nowrap" data-node-id="1:19150" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Wallet
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-clip relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:19151" data-name="Profile">
                    <div className="absolute bg-white h-[96.265px] left-[-0.89px] overflow-clip shadow-[0px_1.783px_4.457px_0px_#00000026] top-[-0.89px] w-[347.625px]" data-node-id="1:19153">
                    </div>
                    <div className="absolute content-stretch flex gap-[110.527px] items-center left-[21.39px] top-[57.94px]" data-node-id="1:19155">
                      <div className="flex items-center justify-center relative shrink-0" data-node-id="1:19156">
                        <div className="-scale-y-100 flex-none rotate-180">
                          <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:19157" data-name="vuesax/linear/arrow-square-right">
                              <div className="col-1 ml-0 mt-0 relative row-1 size-[21.392px]" data-node-id="1:19158" data-name="arrow-square-right">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight3} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex items-center justify-center relative shrink-0" data-node-id="1:19162">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#717784] text-[14px] whitespace-nowrap" data-node-id="1:19163" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Profile
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[90.026px] items-center left-[20.5px] top-[127.46px]" data-node-id="1:19164" data-name="profilr">
                      <div className="content-stretch flex gap-[10.696px] items-center relative shrink-0" data-node-id="1:19165">
                        <div className="border-[#cfcfcf] border-[0.891px] border-solid relative rounded-[9999px] shrink-0 size-[53.481px]" data-node-id="1:19166">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame83} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.565px] items-start relative shrink-0" data-node-id="1:19167">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19168">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19169" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Ken Nwaeze
                            </p>
                          </div>
                          <div className="content-stretch flex gap-[3.565px] items-start relative shrink-0" data-node-id="1:19170">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19171">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19172" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Current balance:
                              </p>
                            </div>
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19173">
                              <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19174" style={{ fontVariationSettings: '"wdth" 100' }}>
                                N10,712:00
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19175" data-name="vuesax/linear/eye-slash">
                        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:19176" data-name="vuesax/linear/eye-slash">
                          <div className="col-1 ml-0 mt-0 relative row-1 size-[12.479px]" data-node-id="1:19177" data-name="eye-slash">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEyeSlash4} />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] h-[55.263px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[11.587px] top-[243.34px] w-[304.84px]" data-node-id="1:19185" data-name="edit profile">
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-1/2" data-node-id="1:19186">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] text-right whitespace-nowrap" data-node-id="1:19187" style={{ fontVariationSettings: '"wdth" 100' }}>{`>`}</p>
                      </div>
                      <div className="absolute content-stretch flex flex-col gap-[3.565px] items-start left-[35.65px] top-[11.59px]" data-node-id="1:19188">
                        <div className="content-stretch flex items-center relative shrink-0" data-node-id="1:19189">
                          <div className="content-stretch flex flex-col gap-[3.565px] items-start relative shrink-0" data-node-id="1:19190">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19191">
                              <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19192" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Edit Profile
                              </p>
                            </div>
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19193">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19194" style={{ fontVariationSettings: '"wdth" 100' }}>
                                Name, phone no, address, email ...
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="absolute content-stretch flex items-center left-[-24.96px] top-[4.46px]" data-node-id="1:19195" data-name="iconoir:profile-circled">
                          <div className="relative shrink-0 size-[16.936px]" data-node-id="1:19196" data-name="Group">
                            <div className="absolute inset-[-3.75%]">
                              <img alt="" className="block max-w-none size-full" src={imgGroup26} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[11.587px] top-[309.3px] w-[304.84px]" data-node-id="1:19199" data-name="statement">
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19200">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] text-right whitespace-nowrap" data-node-id="1:19201" style={{ fontVariationSettings: '"wdth" 100' }}>{`>`}</p>
                      </div>
                      <div className="content-stretch flex gap-[7.131px] items-center relative shrink-0" data-node-id="1:19202">
                        <div className="content-stretch flex items-center relative shrink-0" data-node-id="1:19203" data-name="healthicons:i-certificate-paper-outline">
                          <div className="h-[20.373px] relative shrink-0 w-[14.262px]" data-node-id="1:19204" data-name="Group">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup27} />
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.565px] items-start px-[3.565px] relative shrink-0" data-node-id="1:19208">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19209">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19210" style={{ fontVariationSettings: '"wdth" 100' }}>{`Statements & Reports`}</p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19211">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19212" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Download transaction details, orders, deliveries
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[11.587px] top-[375.26px] w-[304.84px]" data-node-id="1:19213">
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19214">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] text-right whitespace-nowrap" data-node-id="1:19215" style={{ fontVariationSettings: '"wdth" 100' }}>{`>`}</p>
                      </div>
                      <div className="content-stretch flex gap-[7.131px] items-center relative shrink-0" data-node-id="1:19216">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19217" data-name="vuesax/linear/notification">
                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:19218" data-name="vuesax/linear/notification">
                            <div className="col-1 ml-0 mt-0 relative row-1 size-[17.827px]" data-node-id="1:19219" data-name="notification">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNotification2} />
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.565px] items-start relative shrink-0" data-node-id="1:19224">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19225">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19226" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Notification Settings
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19227">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19228" style={{ fontVariationSettings: '"wdth" 100' }}>{`mute, unmute, set location & tracking setting`}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[11.587px] top-[441.22px] w-[304.84px]" data-node-id="1:19229">
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19230">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] text-right whitespace-nowrap" data-node-id="1:19231" style={{ fontVariationSettings: '"wdth" 100' }}>{`>`}</p>
                      </div>
                      <div className="content-stretch flex gap-[7.131px] items-center relative shrink-0" data-node-id="1:19232">
                        <div className="relative shrink-0 size-[19.61px]" data-node-id="1:19233" data-name="vuesax/linear/wallet-2">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearWallet5} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.565px] items-start relative shrink-0" data-node-id="1:19234">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19235">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19236" style={{ fontVariationSettings: '"wdth" 100' }}>{`Card & Bank account settings`}</p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19237">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19238" style={{ fontVariationSettings: '"wdth" 100' }}>
                              change cards, delete card details
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[21.39px] pl-[10.696px] pr-[218.38px] py-[11.587px] top-[507.18px] w-[304.84px]" data-node-id="1:19239">
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19240">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] text-right whitespace-nowrap" data-node-id="1:19241" style={{ fontVariationSettings: '"wdth" 100' }}>{`>`}</p>
                      </div>
                      <div className="content-stretch flex gap-[7.131px] items-center relative shrink-0" data-node-id="1:19242">
                        <div className="h-[23.621px] relative shrink-0 w-[26.107px]" data-node-id="1:19243" data-name="carbon:two-person-lift">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCarbonTwoPersonLift3} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.565px] items-start relative shrink-0" data-node-id="1:19247">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19248">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19249" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Referrals
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19250">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19251" style={{ fontVariationSettings: '"wdth" 100' }}>
                              check no of friends and earn
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[20.5px] pl-[10.696px] pr-[218.38px] py-[11.587px] top-[573.14px] w-[304.84px]" data-node-id="1:19252">
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-[calc(50%-0.74px)]" data-node-id="1:19253">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] text-right whitespace-nowrap" data-node-id="1:19254" style={{ fontVariationSettings: '"wdth" 100' }}>{`>`}</p>
                      </div>
                      <div className="content-stretch flex gap-[7.131px] items-center relative shrink-0" data-node-id="1:19255">
                        <div className="relative shrink-0 size-[21.392px]" data-node-id="1:19256" data-name="vuesax/linear/map">
                          <div className="absolute contents inset-0" data-node-id="I1:19256;44:1149" data-name="vuesax/linear/map">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearMap1} />
                          </div>
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.565px] items-start relative shrink-0" data-node-id="1:19257">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19258">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19259" style={{ fontVariationSettings: '"wdth" 100' }}>
                              About Us
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19260">
                            <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19261" style={{ fontVariationSettings: '"wdth" 100' }}>
                              know more about us, terms and conditions
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col gap-[3.565px] items-start justify-center left-[20.5px] pl-[10.696px] pr-[218.38px] py-[11.587px] top-[639.1px] w-[304.84px]" data-node-id="1:19262">
                      <div className="-translate-y-1/2 absolute content-stretch flex items-center justify-end right-[10.7px] top-1/2" data-node-id="1:19263">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] text-right whitespace-nowrap" data-node-id="1:19264" style={{ fontVariationSettings: '"wdth" 100' }}>{`>`}</p>
                      </div>
                      <div className="content-stretch flex gap-[7.131px] items-center relative shrink-0" data-node-id="1:19265">
                        <div className="h-[21.392px] relative shrink-0 w-[23.251px]" data-node-id="1:19266" data-name="ic:round-log-out">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcRoundLogOut1} />
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1:19269">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19270">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19271" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Log Out
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[150.637px] items-center left-[20.5px] top-[203.23px]" data-node-id="1:19272">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19273">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19274" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Enable dark Mode
                        </p>
                      </div>
                      <div className="h-[23.175px] relative shrink-0 w-[38.384px]" data-node-id="1:19275" data-name="toggle">
                        <div className="absolute bg-[#d7d7d7] cursor-pointer h-[18.83px] left-0 rounded-[9999px] top-[2.17px] w-[36.211px]" data-node-id="I1:19275;23:2529">
                          <div className="absolute bg-white left-[2.17px] rounded-[16px] size-[15.933px] top-[1.45px]" data-node-id="I1:19275;23:2530" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-wrap gap-[48px] items-center justify-center xl:justify-start relative shrink-0 w-full" data-node-id="1:19276">
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-clip relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:19277" data-name="Transaction successful">
                    <div className="absolute content-stretch flex flex-col gap-[7.131px] items-center left-[55.26px] top-[320.88px]" data-node-id="1:19279">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19280">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[26.74px] relative shrink-0 text-[#1f2430] text-[20px] whitespace-nowrap" data-node-id="1:19281" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Transaction Successful
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19282">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:19283" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Your rider is on the way to your destination
                        </p>
                      </div>
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[0] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19284" style={{ fontVariationSettings: '"wdth" 100' }}>
                        <span className="leading-[14.262px] text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>{`Tracking Number `}</span>
                        <span className="leading-[14.262px] text-[12px]" style={{ fontVariationSettings: '"wdth" 100' }}>
                          R-7458-4567-4434-5854
                        </span>
                      </p>
                    </div>
                    <div className="absolute content-stretch flex flex-col gap-[7.131px] items-start left-[20.5px] top-[510.74px]" data-node-id="1:19285">
                      <div className="content-stretch flex flex-col items-center relative shrink-0" data-node-id="1:19286">
                        <div className="bg-[#3a3a3a] content-stretch flex flex-col items-center px-[130.136px] py-[13.37px] relative rounded-[6px] shrink-0 w-[304.84px]" data-node-id="1:19287" data-name="log in">
                          <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap" data-node-id="1:19288" style={{ fontVariationSettings: '"wdth" 100' }}>
                            <p className="leading-[14.262px]">Track my item</p>
                          </div>
                        </div>
                      </div>
                      <div className="border-[#3a3a3a] border-[0.891px] border-solid content-stretch flex flex-col items-center px-[130.136px] py-[13.37px] relative rounded-[6px] shrink-0 w-[304.84px]" data-node-id="1:19289" data-name="log in">
                        <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[#1f2430] text-[14px] text-center whitespace-nowrap" data-node-id="1:19290" style={{ fontVariationSettings: '"wdth" 100' }}>
                          <p className="leading-[14.262px]">Go back to homepage</p>
                        </div>
                      </div>
                    </div>
                    <AnimatedGoodTick nodeId="1:19291" initialSrc={imgGoodTick1} completedSrc={imgGoodTickActive} />
                  </div>
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-clip relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:19292" data-name="Chat driver">
                    <div className="absolute h-[259.382px] left-[-1.78px] overflow-clip top-[549.07px] w-[347.625px]" data-node-id="1:19294" data-name="Alphabetic 1">
                      <div className="absolute contents inset-[0_-13.59%_0_0]" data-node-id="1:19295" data-name="System-/-Keyboards-/-iPhone-/-Light-/-Alphabetic">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSystemKeyboardsIPhoneLightAlphabetic} />
                        <div className="absolute contents inset-[2.75%_-13.59%_27.15%_0.8%]" data-node-id="1:19300" data-name="Keys">
                          <div className="absolute contents inset-[58.42%_1.73%_27.15%_75.02%]" data-node-id="1:19301" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Gray">
                            <div className="absolute inset-[58.42%_1.73%_27.15%_75.02%]" data-node-id="1:19302" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-4.41%_-11.9%_-4.41%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[61.86%_10.55%_31.59%_83.91%] leading-[normal] text-[#1f2430] text-[14px]" data-node-id="1:19305" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Go
                            </p>
                          </div>
                          <div className="absolute contents inset-[58.42%_26.56%_27.15%_25.37%]" data-node-id="1:19306" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Small">
                            <div className="absolute inset-[58.42%_26.56%_27.15%_25.37%]" data-node-id="1:19307" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-2.13%_-11.9%_-2.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle1} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[61.86%_44.98%_31.59%_43.66%] leading-[normal] text-[#1f2430] text-[14px]" data-node-id="1:19310" style={{ fontVariationSettings: '"wdth" 100' }}>
                              space
                            </p>
                          </div>
                          <div className="absolute contents inset-[58.42%_76.22%_27.15%_0.8%]" data-node-id="1:19311" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Gray">
                            <div className="absolute inset-[58.42%_76.22%_27.15%_0.8%]" data-node-id="1:19312" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-4.46%_-11.9%_-4.46%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle2} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[61.86%_84.04%_31.59%_8.83%] leading-[normal] text-[#1f2430] text-[14px]" data-node-id="1:19315" style={{ fontVariationSettings: '"wdth" 100' }}>
                              123
                            </p>
                          </div>
                          <div className="absolute contents inset-[34.36%_-13.59%_45.7%_87.18%]" data-node-id="1:19316" data-name="Delete">
                            <div className="absolute contents inset-[34.36%_-13.59%_45.7%_87.18%]" data-node-id="1:19317" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Gray">
                              <div className="absolute inset-[39.86%_1.73%_45.7%_87.18%]" data-node-id="1:19318" data-name="Rectangle">
                                <div className="absolute inset-[-7.14%_-9.24%_-11.9%_-9.24%]">
                                  <img alt="" className="block max-w-none size-full" src={imgRectangle3} />
                                </div>
                              </div>
                              <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[34.36%_-13.59%_59.08%_87.18%] leading-[normal] text-[14px] text-[transparent]" data-node-id="1:19321" style={{ fontVariationSettings: '"wdth" 100' }}>
                                ​
                              </p>
                            </div>
                            <div className="absolute inset-[44.21%_4.29%_49.95%_89.73%]" data-node-id="1:19322" data-name="Delete-Button">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDeleteButton} />
                            </div>
                          </div>
                          <div className="absolute contents inset-[32.13%_72.79%_45.7%_0.8%]" data-node-id="1:19323" data-name="Shift">
                            <div className="absolute contents inset-[32.13%_72.79%_45.7%_0.8%]" data-node-id="1:19324" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                              <div className="absolute inset-[39.86%_88.11%_45.7%_0.8%]" data-node-id="1:19325" data-name="Rectangle">
                                <div className="absolute inset-[-7.14%_-9.24%_-11.9%_-9.24%]">
                                  <img alt="" className="block max-w-none size-full" src={imgRectangle4} />
                                </div>
                              </div>
                              <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[32.13%_72.79%_58.62%_0.8%] leading-[normal] text-[20px] text-[transparent]" data-node-id="1:19328" style={{ fontVariationSettings: '"wdth" 100' }}>
                                ​
                              </p>
                            </div>
                            <div className="absolute inset-[44.06%_91.13%_50.29%_3.88%]" data-node-id="1:19329" data-name="Vector">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector257} />
                            </div>
                          </div>
                          <div className="absolute contents inset-[39.86%_16.26%_45.7%_75.29%]" data-node-id="1:19330" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[39.86%_16.26%_45.7%_75.29%]" data-node-id="1:19331" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_17.59%_48.65%_77.12%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19334" style={{ fontVariationSettings: '"wdth" 100' }}>
                              M
                            </p>
                          </div>
                          <div className="absolute contents inset-[39.86%_26.3%_45.7%_65.25%]" data-node-id="1:19335" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[39.86%_26.3%_45.7%_65.25%]" data-node-id="1:19336" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_28.03%_48.65%_67.48%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19339" style={{ fontVariationSettings: '"wdth" 100' }}>
                              N
                            </p>
                          </div>
                          <div className="absolute contents inset-[39.86%_36.33%_45.7%_55.21%]" data-node-id="1:19340" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[39.86%_36.33%_45.7%_55.21%]" data-node-id="1:19341" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_38.35%_48.65%_57.69%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19344" style={{ fontVariationSettings: '"wdth" 100' }}>
                              B
                            </p>
                          </div>
                          <div className="absolute contents inset-[39.86%_46.11%_45.7%_45.44%]" data-node-id="1:19345" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[39.86%_46.11%_45.7%_45.44%]" data-node-id="1:19346" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_48.17%_48.65%_47.87%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19349" style={{ fontVariationSettings: '"wdth" 100' }}>
                              V
                            </p>
                          </div>
                          <div className="absolute contents inset-[39.86%_56.14%_45.7%_35.4%]" data-node-id="1:19350" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[39.86%_56.14%_45.7%_35.4%]" data-node-id="1:19351" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_58.33%_48.65%_37.71%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19354" style={{ fontVariationSettings: '"wdth" 100' }}>
                              C
                            </p>
                          </div>
                          <div className="absolute contents inset-[39.86%_65.92%_45.7%_25.63%]" data-node-id="1:19355" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[39.86%_65.92%_45.7%_25.63%]" data-node-id="1:19356" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_67.99%_48.65%_28.04%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19359" style={{ fontVariationSettings: '"wdth" 100' }}>
                              X
                            </p>
                          </div>
                          <div className="absolute contents inset-[39.86%_75.96%_45.7%_15.59%]" data-node-id="1:19360" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[39.86%_75.96%_45.7%_15.59%]" data-node-id="1:19361" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[42.1%_78.24%_48.65%_18.06%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19364" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Z
                            </p>
                          </div>
                          <div className="absolute contents inset-[21.31%_6.49%_64.26%_85.06%]" data-node-id="1:19365" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[21.31%_6.49%_64.26%_85.06%]" data-node-id="1:19366" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_8.76%_67.21%_87.81%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19369" style={{ fontVariationSettings: '"wdth" 100' }}>
                              L
                            </p>
                          </div>
                          <div className="absolute contents inset-[21.31%_16.52%_64.26%_75.02%]" data-node-id="1:19370" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[21.31%_16.52%_64.26%_75.02%]" data-node-id="1:19371" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_18.54%_67.21%_77.5%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19374" style={{ fontVariationSettings: '"wdth" 100' }}>
                              K
                            </p>
                          </div>
                          <div className="absolute contents inset-[21.31%_26.3%_64.26%_65.25%]" data-node-id="1:19375" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[21.31%_26.3%_64.26%_65.25%]" data-node-id="1:19376" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_28.48%_67.21%_68.08%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19379" style={{ fontVariationSettings: '"wdth" 100' }}>
                              J
                            </p>
                          </div>
                          <div className="absolute contents inset-[21.31%_36.33%_64.26%_55.21%]" data-node-id="1:19380" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[21.31%_36.33%_64.26%_55.21%]" data-node-id="1:19381" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_38.07%_67.21%_57.44%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19384" style={{ fontVariationSettings: '"wdth" 100' }}>
                              H
                            </p>
                          </div>
                          <div className="absolute contents inset-[21.31%_46.11%_64.26%_45.44%]" data-node-id="1:19385" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[21.31%_46.11%_64.26%_45.44%]" data-node-id="1:19386" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_48.12%_67.21%_47.65%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19389" style={{ fontVariationSettings: '"wdth" 100' }}>
                              G
                            </p>
                          </div>
                          <div className="absolute contents inset-[21.31%_56.14%_64.26%_35.4%]" data-node-id="1:19390" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[21.31%_56.14%_64.26%_35.4%]" data-node-id="1:19391" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_58.43%_67.21%_38.13%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19394" style={{ fontVariationSettings: '"wdth" 100' }}>
                              F
                            </p>
                          </div>
                          <div className="absolute contents inset-[21.31%_65.92%_64.26%_25.63%]" data-node-id="1:19395" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[21.31%_65.92%_64.26%_25.63%]" data-node-id="1:19396" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_68.14%_67.21%_27.9%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19399" style={{ fontVariationSettings: '"wdth" 100' }}>
                              D
                            </p>
                          </div>
                          <div className="absolute contents inset-[21.31%_75.96%_64.26%_15.59%]" data-node-id="1:19400" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[21.31%_75.96%_64.26%_15.59%]" data-node-id="1:19401" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_78.17%_67.21%_18.13%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19404" style={{ fontVariationSettings: '"wdth" 100' }}>
                              S
                            </p>
                          </div>
                          <div className="absolute contents inset-[21.31%_85.73%_64.26%_5.82%]" data-node-id="1:19405" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[21.31%_85.73%_64.26%_5.82%]" data-node-id="1:19406" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[23.54%_87.79%_67.21%_8.25%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19409" style={{ fontVariationSettings: '"wdth" 100' }}>
                              A
                            </p>
                          </div>
                          <div className="absolute contents inset-[2.75%_1.73%_82.82%_89.82%]" data-node-id="1:19410" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[2.75%_1.73%_82.82%_89.82%]" data-node-id="1:19411" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_3.68%_85.76%_92.36%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19414" style={{ fontVariationSettings: '"wdth" 100' }}>
                              P
                            </p>
                          </div>
                          <div className="absolute contents inset-[2.75%_11.5%_82.82%_80.04%]" data-node-id="1:19415" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[2.75%_11.5%_82.82%_80.04%]" data-node-id="1:19416" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_13.59%_85.76%_82.18%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19419" style={{ fontVariationSettings: '"wdth" 100' }}>
                              O
                            </p>
                          </div>
                          <div className="absolute contents inset-[2.75%_21.54%_82.82%_70.01%]" data-node-id="1:19420" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[2.75%_21.54%_82.82%_70.01%]" data-node-id="1:19421" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_24.51%_85.76%_73.64%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19424" style={{ fontVariationSettings: '"wdth" 100' }}>
                              I
                            </p>
                          </div>
                          <div className="absolute contents inset-[2.75%_31.31%_82.82%_60.23%]" data-node-id="1:19425" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[2.75%_31.31%_82.82%_60.23%]" data-node-id="1:19426" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_33.56%_85.76%_62.47%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19429" style={{ fontVariationSettings: '"wdth" 100' }}>
                              U
                            </p>
                          </div>
                          <div className="absolute contents inset-[2.75%_41.35%_82.82%_50.2%]" data-node-id="1:19430" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[2.75%_41.35%_82.82%_50.2%]" data-node-id="1:19431" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_43.63%_85.76%_52.68%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19434" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Y
                            </p>
                          </div>
                          <div className="absolute contents inset-[2.75%_51.13%_82.82%_40.42%]" data-node-id="1:19435" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[2.75%_51.13%_82.82%_40.42%]" data-node-id="1:19436" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_53.33%_85.76%_42.97%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19439" style={{ fontVariationSettings: '"wdth" 100' }}>
                              T
                            </p>
                          </div>
                          <div className="absolute contents inset-[2.75%_61.16%_82.82%_30.38%]" data-node-id="1:19440" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[2.75%_61.16%_82.82%_30.38%]" data-node-id="1:19441" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_63.43%_85.76%_32.87%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19444" style={{ fontVariationSettings: '"wdth" 100' }}>
                              R
                            </p>
                          </div>
                          <div className="absolute contents inset-[2.75%_70.94%_82.82%_20.61%]" data-node-id="1:19445" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[2.75%_70.94%_82.82%_20.61%]" data-node-id="1:19446" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_73.29%_85.76%_23.27%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19449" style={{ fontVariationSettings: '"wdth" 100' }}>
                              E
                            </p>
                          </div>
                          <div className="absolute contents inset-[2.75%_80.97%_82.82%_10.57%]" data-node-id="1:19450" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[2.75%_80.97%_82.82%_10.57%]" data-node-id="1:19451" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_82.59%_85.76%_12.13%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19454" style={{ fontVariationSettings: '"wdth" 100' }}>
                              W
                            </p>
                          </div>
                          <div className="absolute contents inset-[2.75%_90.75%_82.82%_0.8%]" data-node-id="1:19455" data-name="System-/-Keyboards-/-iPhone-/-x-/-Key---Light-Large">
                            <div className="absolute inset-[2.75%_90.75%_82.82%_0.8%]" data-node-id="1:19456" data-name="Rectangle">
                              <div className="absolute inset-[-7.14%_-12.13%_-11.9%_-12.13%]">
                                <img alt="" className="block max-w-none size-full" src={imgRectangle5} />
                              </div>
                            </div>
                            <p className="[word-break:break-word] absolute font-['Roboto'] font-normal inset-[4.98%_92.83%_85.76%_2.94%] leading-[normal] text-[#1f2430] text-[20px]" data-node-id="1:19459" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Q
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[0.891px] items-center left-[20.5px] top-[500.05px]" data-node-id="1:19460">
                      <div className="content-stretch flex gap-[6.239px] items-center relative shrink-0" data-node-id="1:19461">
                        <div className="h-[24.066px] relative shrink-0 w-[24.792px]" data-node-id="1:19462" data-name="Emoji">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEmoji1} />
                        </div>
                        <div className="bg-[#cfcfcf] content-stretch flex flex-col gap-[8.022px] h-[35.654px] items-center pb-[8.913px] pt-[7.131px] relative rounded-[6px] shrink-0 w-[237.989px]" data-node-id="1:19463">
                          <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Roboto'] font-normal justify-center leading-[0] left-[28.52px] text-[#1f2430] text-[12px] top-[calc(50%+0.37px)] whitespace-nowrap" data-node-id="1:19464" style={{ fontVariationSettings: '"wdth" 100' }}>
                            <p className="leading-[14.262px]">Enter message</p>
                          </div>
                          <div className="-translate-y-1/2 absolute h-[15.084px] left-[90.66%] right-[4.84%] top-[calc(50%+0.41px)]" data-node-id="1:19465" data-name="Dictation">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDictation} />
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-center relative shrink-0 size-[39.104px]" data-node-id="1:19466">
                        <div className="flex-none rotate-[58.82deg]">
                          <div className="bg-white content-stretch flex items-start relative" data-name="vuesax/broken/triangle">
                            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="I1:19466;46:1433" data-name="vuesax/broken/triangle">
                              <div className="col-1 ml-0 mt-0 relative row-1 size-[28.475px]" data-node-id="I1:19466;46:1434" data-name="triangle">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTriangle} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white h-[96.265px] left-[-0.89px] overflow-clip shadow-[0px_1.783px_4.457px_0px_#00000026] top-[-0.89px] w-[347.625px]" data-node-id="1:19467">
                      <div className="absolute h-[20.497px] left-[304.81px] top-[56.15px] w-[20.716px]" data-node-id="1:19469" data-name="fluent:call-20-regular" />
                    </div>
                    <div className="absolute content-stretch flex gap-[74.873px] items-center left-[20.5px] top-[45.46px]" data-node-id="1:19470">
                      <div className="content-stretch flex gap-[58.829px] items-center relative shrink-0" data-node-id="1:19471">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="1:19472">
                          <div className="-scale-y-100 flex-none rotate-180">
                            <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:19473" data-name="vuesax/linear/arrow-square-right">
                                <div className="col-1 ml-0 mt-0 relative row-1 size-[21.392px]" data-node-id="1:19474" data-name="arrow-square-right">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight4} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex items-center relative shrink-0" data-node-id="1:19478" data-name="profilr">
                          <div className="content-stretch flex gap-[7.68px] items-center relative shrink-0" data-node-id="1:19479">
                            <div className="border-[#cfcfcf] border-[0.64px] border-solid relative rounded-[16px] shrink-0 size-[38.402px]" data-node-id="1:19480">
                              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgFrame84} />
                            </div>
                            <div className="content-stretch flex flex-col gap-[2.56px] items-start relative shrink-0" data-node-id="1:19481">
                              <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19482">
                                <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:19483" style={{ fontVariationSettings: '"wdth" 100' }}>
                                  Chinoso James
                                </p>
                              </div>
                              <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19484">
                                <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19485" style={{ fontVariationSettings: '"wdth" 100' }}>
                                  Online
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="h-[16.397px] relative shrink-0 w-[12.515px]" data-node-id="1:19486" data-name="Vector">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector258} />
                      </div>
                    </div>
                    <div className="absolute bg-[#3a3a3a] content-stretch flex items-start left-[calc(25%+42.78px)] p-[8.913px] rounded-[6px] top-[122.11px]" data-node-id="1:19487">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[10px] text-white w-[178.269px]" data-node-id="1:19488" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Hello, Please check your phone, I just booked you to deliver my stuff
                      </p>
                    </div>
                    <div className="absolute bg-[#3a3a3a] content-stretch flex items-start left-[calc(50%+22.28px)] pl-[8.022px] py-[8.913px] rounded-[6px] top-[278.99px]" data-node-id="1:19489">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[10px] text-white w-[121.223px]" data-node-id="1:19490" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Alright, I wll be waiting
                      </p>
                    </div>
                    <div className="absolute bg-[#cfcfcf] content-stretch flex items-start left-[22.28px] p-[8.913px] rounded-[6px] top-[179.16px]" data-node-id="1:19491">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] w-[178.269px]" data-node-id="1:19492" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Thank you for contacting me.
                      </p>
                    </div>
                    <div className="absolute bg-[#cfcfcf] content-stretch flex items-start left-[22.28px] p-[8.913px] rounded-[6px] top-[221.95px]" data-node-id="1:19493">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] w-[178.269px]" data-node-id="1:19494" style={{ fontVariationSettings: '"wdth" 100' }}>
                        I am already on my way to the pick up venue.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-clip relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:19495" data-name="Add Payment method">
                    <div className="absolute bg-white h-[96.265px] left-[-0.89px] overflow-clip shadow-[0px_1.783px_4.457px_0px_#00000026] top-[-0.89px] w-[347.625px]" data-node-id="1:19497">
                    </div>
                    <div className="absolute flex items-center justify-center left-[21.39px] top-[57.94px]" data-node-id="1:19499">
                      <div className="-scale-y-100 flex-none rotate-180">
                        <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                          <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:19500" data-name="vuesax/linear/arrow-square-right">
                            <div className="col-1 ml-0 mt-0 relative row-1 size-[21.392px]" data-node-id="1:19501" data-name="arrow-square-right">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight5} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex items-center justify-center left-[calc(25%+17.83px)] top-[61.5px]" data-node-id="1:19505">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] text-center whitespace-nowrap" data-node-id="1:19506" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Add payment method
                      </p>
                    </div>
                    <PaymentMethodSelector defaultSelectedSrc={imgFrame20} hoverSrc={imgRadioHover} pressedSrc={imgRadioPressed} />
                <div className="absolute content-stretch flex flex-col items-center left-[20.5px] top-[616.81px]" data-node-id="1:19528">
                      <div className="bg-[#3a3a3a] content-stretch flex flex-col items-center px-[130.136px] py-[13.37px] relative rounded-[6px] shrink-0 w-[304.84px]" data-node-id="1:19529" data-name="log in">
                        <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap" data-node-id="1:19530" style={{ fontVariationSettings: '"wdth" 100' }}>
                          <p className="leading-[14.262px]">Proceed to pay</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-clip relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:19531" data-name="Add Payment method">
                    <div className="absolute content-stretch flex flex-col gap-[8.319px] items-center left-[calc(25%+8.91px)] top-[114.98px]" data-node-id="1:19533">
                      <div className="border-[#cfcfcf] border-[1.248px] border-solid relative rounded-[9999px] shrink-0 size-[74.873px]" data-node-id="1:19534">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame84} />
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19535">
                        <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[16.638px] relative shrink-0 text-[#1f2430] text-[16px] whitespace-nowrap" data-node-id="1:19536" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Chinoso James
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19537">
                        <p className="[word-break:break-word] font-['Roboto'] font-bold leading-[16.638px] relative shrink-0 text-[#717784] text-[16px] whitespace-nowrap" data-node-id="1:19538" style={{ fontVariationSettings: '"wdth" 100' }}>
                          +234 603 6543 7265
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19539">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[16.638px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:19540" style={{ fontVariationSettings: '"wdth" 100' }}>
                          calling...
                        </p>
                      </div>
                    </div>
                    <div className="absolute bg-[#f2f2f2] content-stretch flex items-start left-[20.5px] px-[49.162px] py-[43.799px] rounded-[6px] top-[366.73px]" data-node-id="1:19541">
                      <div className="content-stretch flex flex-col gap-[50.056px] items-center relative shrink-0" data-node-id="1:19542">
                        <div className="content-stretch flex flex-col gap-[38.436px] items-end relative shrink-0" data-node-id="1:19543">
                          <div className="content-stretch flex gap-[74.19px] items-center relative shrink-0" data-node-id="1:19544">
                            <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-node-id="1:19545">
                              <div className="bg-[#3a3a3a] h-[27.133px] relative rounded-[6px] shrink-0 w-[1.809px]" data-node-id="1:19546" />
                              <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[1.809px] items-center justify-center left-[calc(50%+0.15px)] top-1/2 w-[27.133px]" data-node-id="1:19547">
                                <div className="-rotate-90 flex-none">
                                  <div className="bg-[#3a3a3a] h-[27.133px] relative rounded-[6px] w-[1.809px]" />
                                </div>
                              </div>
                            </div>
                            <div className="content-stretch flex gap-[7.235px] items-start relative shrink-0" data-node-id="1:19548">
                              <div className="bg-[#3a3a3a] h-[27.133px] relative rounded-[6px] shrink-0 w-[1.809px]" data-node-id="1:19549" />
                              <div className="bg-[#3a3a3a] h-[27.133px] relative rounded-[6px] shrink-0 w-[1.809px]" data-node-id="1:19550" />
                            </div>
                            <div className="h-[21.706px] relative shrink-0 w-[28.943px]" data-node-id="1:19551">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame159} />
                            </div>
                          </div>
                          <div className="content-stretch flex gap-[58.995px] items-center relative shrink-0" data-node-id="1:19553">
                            <div className="h-[28.702px] relative shrink-0 w-[28.749px]" data-node-id="1:19554" data-name="radix-icons:speaker-loud">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRadixIconsSpeakerLoud} />
                            </div>
                            <div className="content-stretch flex items-start px-[2.713px] relative shrink-0" data-node-id="1:19556" data-name="bi:mic-mute">
                              <div className="h-[28.033px] relative shrink-0 w-[22.269px]" data-node-id="1:19557" data-name="Group">
                                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgGroup28} />
                              </div>
                            </div>
                            <div className="relative shrink-0 size-[31.655px]" data-node-id="1:19560" data-name="ion:keypad-outline">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIonKeypadOutline} />
                            </div>
                          </div>
                        </div>
                        <div className="bg-[#3a3a3a] content-stretch flex items-start p-[13.567px] relative rounded-[9999px] shrink-0" data-node-id="1:19571">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19572">
                            <div className="flex h-[34.056px] items-center justify-center relative shrink-0 w-[36.34px]" data-node-id="1:19573">
                              <div className="flex-none rotate-[120.41deg]">
                                <div className="h-[28.924px] relative w-[22.513px]">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame157} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-wrap gap-[48px] items-center justify-center xl:justify-start relative shrink-0 w-full" data-node-id="1:19575">
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-clip relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:19576" data-name="Tracking Package">
                    <div className="absolute content-stretch flex items-start left-[21.39px] top-[321.78px]" data-node-id="1:19577">
                      <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19578" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Tracking Number
                      </p>
                    </div>
                    <div className="absolute content-stretch flex items-start left-[21.39px] top-[389.52px]" data-node-id="1:19579">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="1:19580" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Package Status
                      </p>
                    </div>
                    <div className="absolute content-stretch flex flex-col gap-[10.696px] items-start left-[39.22px] top-[425.17px]" data-node-id="1:19581">
                      <div className="content-stretch flex flex-col gap-[3.565px] items-start relative shrink-0" data-node-id="1:19582">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19583">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="1:19584" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Courier requested
                          </p>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[6.239px] items-start leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19585">
                          <p className="relative shrink-0" data-node-id="1:19586" style={{ fontVariationSettings: '"wdth" 100' }}>
                            July 7 2022
                          </p>
                          <p className="relative shrink-0" data-node-id="1:19587" style={{ fontVariationSettings: '"wdth" 100' }}>
                            08:00am
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col gap-[3.565px] items-start relative shrink-0" data-node-id="1:19588">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19589">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="1:19590" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Package ready for delivery
                          </p>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[6.239px] items-start leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19591">
                          <p className="relative shrink-0" data-node-id="1:19592" style={{ fontVariationSettings: '"wdth" 100' }}>
                            July 7 2022
                          </p>
                          <p className="relative shrink-0" data-node-id="1:19593" style={{ fontVariationSettings: '"wdth" 100' }}>
                            08:30am
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col gap-[3.565px] items-start relative shrink-0" data-node-id="1:19594">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19595">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:19596" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Package in transit
                          </p>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[6.239px] items-start leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19597">
                          <p className="relative shrink-0" data-node-id="1:19598" style={{ fontVariationSettings: '"wdth" 100' }}>
                            July 7 2022
                          </p>
                          <p className="relative shrink-0" data-node-id="1:19599" style={{ fontVariationSettings: '"wdth" 100' }}>
                            10:30am
                          </p>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col gap-[3.565px] items-start relative shrink-0" data-node-id="1:19600">
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19601">
                          <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#717784] text-[12px] whitespace-nowrap" data-node-id="1:19602" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Package delivered
                          </p>
                        </div>
                        <div className="[word-break:break-word] content-stretch flex font-['Roboto'] font-normal gap-[6.239px] items-start leading-[14.262px] relative shrink-0 text-[#717784] text-[10px] whitespace-nowrap" data-node-id="1:19603">
                          <p className="relative shrink-0" data-node-id="1:19604" style={{ fontVariationSettings: '"wdth" 100' }}>
                            July 7 2022
                          </p>
                          <p className="relative shrink-0" data-node-id="1:19605" style={{ fontVariationSettings: '"wdth" 100' }}>
                            10:30am
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[7.131px] items-center left-[21.39px] top-[357.43px]" data-node-id="1:19606">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19607">
                        <div className="bg-[#3a3a3a] relative rounded-[16px] shrink-0 size-[13.689px]" data-node-id="1:19608" data-name="vuesax/linear/sun">
                          <div className="absolute contents inset-0" data-node-id="I1:19608;20:8" data-name="vuesax/linear/sun">
                            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSun} />
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19609">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[17.827px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19610" style={{ fontVariationSettings: '"wdth" 100' }}>
                          R-7458-4567-4434-5854
                        </p>
                      </div>
                    </div>
                    <div className="absolute h-[140.833px] left-[20.5px] top-[425.17px] w-[12.479px]" data-node-id="1:19611">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame178} />
                    </div>
                    <div className="absolute content-stretch flex flex-col items-center left-[20.5px] top-[616.81px]" data-node-id="1:19619">
                      <div className="bg-[#3a3a3a] content-stretch flex flex-col items-center px-[130.136px] py-[13.37px] relative rounded-[6px] shrink-0 w-[304.84px]" data-node-id="1:19620" data-name="log in">
                        <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap" data-node-id="1:19621" style={{ fontVariationSettings: '"wdth" 100' }}>
                          <p className="leading-[14.262px]">View Package Info</p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute h-[285.231px] left-[-0.89px] overflow-clip top-[-0.89px] w-[347.625px]" data-node-id="1:19622">
                      <div className="absolute h-[322.107px] left-[-131.03px] top-[-4.64px] w-[586.63px]" data-node-id="1:19623" data-name="image 1">
                        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
                      </div>
                      <div className="absolute left-[215.19px] size-[17.275px] top-[156.59px]" data-node-id="1:19626" data-name="Icons / Pin">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin2} />
                      </div>
                      <div className="absolute left-[130.98px] size-[17.275px] top-[237.21px]" data-node-id="1:19627" data-name="Icons / Pin">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin3} />
                      </div>
                      <div className="absolute left-[145.01px] size-[17.275px] top-[241.53px]" data-node-id="1:19628" data-name="Icons / Pin">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin3} />
                      </div>
                      <div className="absolute left-[130.62px] size-[17.275px] top-[133.56px]" data-node-id="1:19629" data-name="Icons / Pin">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin3} />
                      </div>
                      <div className="absolute left-[-23.78px] size-[17.275px] top-[177.1px]" data-node-id="1:19630" data-name="Icons / Pin">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin3} />
                      </div>
                      <div className="absolute left-[-81px] size-[17.275px] top-[61.58px]" data-node-id="1:19631" data-name="Icons / Pin">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin3} />
                      </div>
                      <div className="absolute left-[359.51px] size-[17.275px] top-[219.93px]" data-node-id="1:19632" data-name="Icons / Pin">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin3} />
                      </div>
                      <div className="absolute left-[368.15px] size-[17.275px] top-[190.06px]" data-node-id="1:19633" data-name="Icons / Pin">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin3} />
                      </div>
                      <div className="absolute left-[382.54px] size-[17.275px] top-[61.58px]" data-node-id="1:19634" data-name="Icons / Pin">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconsPin3} />
                      </div>
                      <div className="absolute h-[107.407px] left-[126.57px] top-[147.96px] w-[26.74px]" data-node-id="1:19636">
                        <div className="absolute inset-[0_-1.67%_-0.41%_-1.84%]">
                          <img alt="" className="block max-w-none size-full" src={imgVector259} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-x-clip overflow-y-auto relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:19637" data-name="Book a driver">
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[88.451px] items-center left-[20.5px] py-[10.721px] top-[173.81px]" data-node-id="1:19639" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19640">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19641">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame87} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19642">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19643">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19644" style={{ fontVariationSettings: '"wdth" 100' }}>
                              John Joshua
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19645">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19646">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19647" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-456-223U
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19648">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19649">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19651">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19653">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19655">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19657">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[98.048px] items-center left-[20.5px] py-[10.721px] top-[262.95px] w-[304.84px]" data-node-id="1:19659" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19660">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19661">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame88} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19662">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19663">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19664" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Saviour Bill
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19665">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19666">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19667" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-432-723K
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19668">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19669">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19671">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19673">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19675">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19677">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[63.286px] items-center left-[20.5px] py-[10.721px] top-[352.08px] w-[304.84px]" data-node-id="1:19679" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19680">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19681">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame89} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19682">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19683">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19684" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Chinonso James
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19685">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19686">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19687" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-359-224G
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19688">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19689">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19691">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19693">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19695">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19697">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[109.636px] items-center left-[20.5px] py-[10.721px] top-[441.22px] w-[304.84px]" data-node-id="1:19699" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19700">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19701">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame90} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19702">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19703">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19704" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Raph Ron
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19705">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19706">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19707" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-890-245N
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19708">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19709">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19711">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19713">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19715">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19717">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[98.939px] items-center left-[20.5px] py-[10.721px] top-[530.35px]" data-node-id="1:19719" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19720">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19721">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame91} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19722">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19723">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19724" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Joy Ezekiel
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19725">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19726">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19727" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-434-221C
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19728">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19729">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19731">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19733">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19735">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19737">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[96.265px] items-center left-[20.5px] py-[10.721px] top-[619.49px]" data-node-id="1:19739" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19740">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19741">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame92} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19742">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19743">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19744" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Wonder Obi
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19745">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19746">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19747" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-345-267V
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19748">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19749">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19751">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19753">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19755">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19757">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[92.7px] items-center left-[20.5px] py-[10.721px] top-[708.62px]" data-node-id="1:19759" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19760">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19761">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame93} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19762">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19763">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19764" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Amara Chidi
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19765">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19766">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19767" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-673-651B
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19768">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19769">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19771">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19773">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19775">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19777">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[55.263px] items-center left-[20.5px] py-[10.721px] top-[797.75px]" data-node-id="1:19779" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19780">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19781">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame94} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19782">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19783">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19784" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Suleman Adebayo
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19785">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19786">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19787" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-556-226U
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19788">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19789">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19791">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19793">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19795">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19797">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[84.678px] items-center left-[20.5px] py-[10.721px] top-[886.89px]" data-node-id="1:19799" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19800">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19801">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame95} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19802">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19803">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19804" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Musa Francis
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19805">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19806">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19807" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-486-267X
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19808">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19809">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19811">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19813">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19815">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19817">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[106.961px] items-center left-[20.5px] py-[10.721px] top-[976.02px]" data-node-id="1:19819" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19820">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19821">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame96} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19822">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19823">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19824" style={{ fontVariationSettings: '"wdth" 100' }}>
                              John Kalu
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19825">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19826">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19827" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-136-323U
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19828">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19829">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19831">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19833">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19835">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19837">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[78.438px] items-center left-[20.5px] py-[10.721px] top-[1065.16px] w-[304.84px]" data-node-id="1:19839" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19840">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19841">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame97} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19842">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19843">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19844" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Hustle Joshua
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19845">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19846">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19847" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-904-213J
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19848">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19849">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19851">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19853">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19855">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19857">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[77.547px] items-center left-[20.5px] py-[10.721px] top-[1154.29px] w-[304.84px]" data-node-id="1:19859" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19860">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19861">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame98} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19862">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19863">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19864" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Best Obasanjo
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19865">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19866">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19867" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-676-221Z
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19868">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19869">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19871">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19873">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19875">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19877">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[88.451px] items-center left-[20.5px] py-[10.721px] top-[1243.43px] w-[304.84px]" data-node-id="1:19879" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19880">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19881">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame99} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19882">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19883">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19884" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Lionel Messi
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19885">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19886">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19887" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-256-903U
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19888">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19889">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19891">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19893">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19895">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19897">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[88.451px] items-center left-[19.61px] py-[10.721px] top-[1332.56px] w-[304.84px]" data-node-id="1:19899" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19900">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19901">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame100} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19902">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19903">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19904" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Lionel Messi
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19905">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19906">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19907" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-256-903U
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19908">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19909">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19911">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19913">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19915">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19917">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white h-[96.265px] left-[-0.89px] overflow-clip shadow-[0px_1.783px_4.457px_0px_#00000026] top-[-0.89px] w-[347.625px]" data-node-id="1:19919">
                      <div className="absolute content-stretch flex gap-[80.221px] items-center left-[21.39px] top-[58.83px]" data-node-id="1:19921">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="1:19922">
                          <div className="-scale-y-100 flex-none rotate-180">
                            <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:19923" data-name="vuesax/linear/arrow-square-right">
                                <div className="col-1 ml-0 mt-0 relative row-1 size-[21.392px]" data-node-id="1:19924" data-name="arrow-square-right">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight6} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19928">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19929" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Book a Rider
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-[#cfcfcf] content-stretch flex gap-[17.827px] items-start left-[20.5px] pl-[10.696px] pr-[217.488px] py-[10.696px] rounded-[6px] top-[116.77px] w-[304.84px]" data-node-id="1:19930">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="1:19931" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search for a driver
                      </p>
                      <div className="-translate-y-1/2 absolute left-[284.34px] size-[10.696px] top-[calc(50%-0.37px)]" data-node-id="1:19932" data-name="vuesax/linear/search-normal">
                        <div className="absolute contents inset-0" data-node-id="1:19933" data-name="vuesax/linear/search-normal">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal2} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-x-clip overflow-y-auto relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:19938" data-name="Book a driver">
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[88.451px] items-center left-[20.5px] py-[10.721px] top-[173.81px]" data-node-id="1:19940" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19941">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19942">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame87} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19943">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19944">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19945" style={{ fontVariationSettings: '"wdth" 100' }}>
                              John Joshua
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19946">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19947">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19948" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-456-223U
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19949">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19950">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19952">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19954">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19956">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19958">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[98.048px] items-center left-[20.5px] py-[10.721px] top-[262.95px] w-[304.84px]" data-node-id="1:19960" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19961">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19962">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame88} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19963">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19964">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19965" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Saviour Bill
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19966">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19967">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19968" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-432-723K
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19969">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19970">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19972">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19974">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19976">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19978">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[63.286px] items-center left-[20.5px] py-[10.721px] top-[352.08px] w-[304.84px]" data-node-id="1:19980" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:19981">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:19982">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame89} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:19983">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19984">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:19985" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Chinonso James
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19986">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:19987">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:19988" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-359-224G
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:19989">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19990">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19992">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19994">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19996">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:19998">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[109.636px] items-center left-[20.5px] py-[10.721px] top-[441.22px] w-[304.84px]" data-node-id="1:20000" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:20001">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:20002">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame90} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:20003">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20004">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20005" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Raph Ron
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20006">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20007">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:20008" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-890-245N
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:20009">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20010">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20012">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20014">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20016">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20018">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[98.939px] items-center left-[20.5px] py-[10.721px] top-[530.35px]" data-node-id="1:20020" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:20021">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:20022">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame91} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:20023">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20024">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20025" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Joy Ezekiel
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20026">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20027">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:20028" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-434-221C
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:20029">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20030">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20032">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20034">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20036">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20038">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[96.265px] items-center left-[20.5px] py-[10.721px] top-[619.49px]" data-node-id="1:20040" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:20041">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:20042">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame92} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:20043">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20044">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20045" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Wonder Obi
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20046">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20047">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:20048" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-345-267V
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:20049">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20050">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20052">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20054">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20056">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20058">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[92.7px] items-center left-[20.5px] py-[10.721px] top-[708.62px]" data-node-id="1:20060" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:20061">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:20062">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame93} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:20063">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20064">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20065" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Amara Chidi
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20066">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20067">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:20068" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-673-651B
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:20069">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20070">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20072">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20074">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20076">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20078">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[55.263px] items-center left-[20.5px] py-[10.721px] top-[797.75px]" data-node-id="1:20080" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:20081">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:20082">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame94} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:20083">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20084">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20085" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Suleman Adebayo
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20086">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20087">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:20088" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-556-226U
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:20089">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20090">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20092">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20094">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20096">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20098">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[84.678px] items-center left-[20.5px] py-[10.721px] top-[886.89px]" data-node-id="1:20100" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:20101">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:20102">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame95} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:20103">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20104">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20105" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Musa Francis
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20106">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20107">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:20108" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-486-267X
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:20109">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20110">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20112">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20114">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20116">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20118">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[106.961px] items-center left-[20.5px] py-[10.721px] top-[976.02px]" data-node-id="1:20120" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:20121">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:20122">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame96} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:20123">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20124">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20125" style={{ fontVariationSettings: '"wdth" 100' }}>
                              John Kalu
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20126">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20127">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:20128" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-136-323U
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:20129">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20130">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20132">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20134">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20136">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20138">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[78.438px] items-center left-[20.5px] py-[10.721px] top-[1065.16px] w-[304.84px]" data-node-id="1:20140" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:20141">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:20142">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame97} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:20143">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20144">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20145" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Hustle Joshua
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20146">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20147">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:20148" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-904-213J
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:20149">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20150">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20152">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20154">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20156">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20158">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[77.547px] items-center left-[20.5px] py-[10.721px] top-[1154.29px] w-[304.84px]" data-node-id="1:20160" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:20161">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:20162">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame98} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:20163">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20164">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20165" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Best Obasanjo
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20166">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20167">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:20168" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-676-221Z
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:20169">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20170">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20172">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20174">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20176">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20178">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[88.451px] items-center left-[20.5px] py-[10.721px] top-[1243.43px] w-[304.84px]" data-node-id="1:20180" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:20181">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:20182">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame99} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:20183">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20184">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20185" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Lionel Messi
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20186">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20187">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:20188" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-256-903U
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:20189">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20190">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20192">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20194">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20196">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20198">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.787px_2.234px_#00000026] flex gap-[88.451px] items-center left-[19.61px] py-[10.721px] top-[1332.56px] w-[304.84px]" data-node-id="1:20200" data-name="profilr">
                      <div className="content-stretch flex gap-[10.721px] items-center relative shrink-0" data-node-id="1:20201">
                        <div className="border-[#cfcfcf] border-[0.893px] border-solid relative rounded-[9999px] shrink-0 size-[53.606px]" data-node-id="1:20202">
                          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[9999px] size-full" src={imgFrame100} />
                        </div>
                        <div className="content-stretch flex flex-col gap-[3.574px] items-start relative shrink-0" data-node-id="1:20203">
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20204">
                            <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.295px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20205" style={{ fontVariationSettings: '"wdth" 100' }}>
                              Lionel Messi
                            </p>
                          </div>
                          <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20206">
                            <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20207">
                              <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.295px] relative shrink-0 text-[#1f2430] text-[10px] whitespace-nowrap" data-node-id="1:20208" style={{ fontVariationSettings: '"wdth" 100' }}>
                                R-256-903U
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="content-stretch flex gap-[7.359px] items-start relative shrink-0" data-node-id="1:20209">
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20210">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20212">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20214">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20216">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                        <div className="h-[7.546px] relative shrink-0 w-[7.907px]" data-node-id="1:20218">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame128} />
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-white h-[96.265px] left-[-0.89px] overflow-clip shadow-[0px_1.783px_4.457px_0px_#00000026] top-[-0.89px] w-[347.625px]" data-node-id="1:20220">
                      <div className="absolute content-stretch flex gap-[80.221px] items-center left-[21.39px] top-[58.83px]" data-node-id="1:20222">
                        <div className="flex items-center justify-center relative shrink-0" data-node-id="1:20223">
                          <div className="-scale-y-100 flex-none rotate-180">
                            <div className="content-stretch flex items-start relative" data-name="vuesax/linear/arrow-square-right">
                              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-node-id="1:20224" data-name="vuesax/linear/arrow-square-right">
                                <div className="col-1 ml-0 mt-0 relative row-1 size-[21.392px]" data-node-id="1:20225" data-name="arrow-square-right">
                                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowSquareRight7} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20229">
                          <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[14.262px] relative shrink-0 text-[#1f2430] text-[14px] whitespace-nowrap" data-node-id="1:20230" style={{ fontVariationSettings: '"wdth" 100' }}>
                            Book a Rider
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bg-[#cfcfcf] content-stretch flex gap-[17.827px] items-start left-[20.5px] pl-[10.696px] pr-[217.488px] py-[10.696px] rounded-[6px] top-[116.77px] w-[304.84px]" data-node-id="1:20231">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap" data-node-id="1:20232" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Search for a driver
                      </p>
                      <div className="-translate-y-1/2 absolute left-[284.34px] size-[10.696px] top-[calc(50%-0.37px)]" data-node-id="1:20233" data-name="vuesax/linear/search-normal">
                        <div className="absolute contents inset-0" data-node-id="1:20234" data-name="vuesax/linear/search-normal">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVuesaxLinearSearchNormal3} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white border-[0.891px] border-black border-solid h-[752.296px] overflow-clip relative rounded-[16px] shrink-0 w-[347.625px]" data-node-id="1:20239" data-name="Delivery successful">
                    <div className="absolute content-stretch flex flex-col gap-[7.131px] items-center left-[55.26px] top-[320.88px]" data-node-id="1:20241">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20242">
                        <p className="[word-break:break-word] font-['Roboto'] font-medium leading-[26.74px] relative shrink-0 text-[#1f2430] text-[20px] whitespace-nowrap" data-node-id="1:20243" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Delivery Successful
                        </p>
                      </div>
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20244">
                        <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:20245" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Your Item has been delivered successfully
                        </p>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex items-start left-[calc(25%+50.81px)] top-[428.74px]" data-node-id="1:20246">
                      <p className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[12px] whitespace-nowrap" data-node-id="1:20247" style={{ fontVariationSettings: '"wdth" 100' }}>
                        Rate Rider
                      </p>
                    </div>
                    <div className="absolute content-stretch flex flex-col items-center left-[20.5px] top-[616.81px]" data-node-id="1:20248">
                      <div className="bg-[#3a3a3a] content-stretch flex flex-col items-center px-[130.136px] py-[13.37px] relative rounded-[6px] shrink-0 w-[304.84px]" data-node-id="1:20249" data-name="log in">
                        <div className="[word-break:break-word] flex flex-col font-['Roboto'] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white whitespace-nowrap" data-node-id="1:20250" style={{ fontVariationSettings: '"wdth" 100' }}>
                          <p className="leading-[14.262px]">Done</p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute content-stretch flex gap-[14.262px] items-start left-[calc(25%+12.48px)] top-[457.26px]" data-node-id="1:20251">
                      <div className="h-[14.624px] relative shrink-0 w-[15.323px]" data-node-id="1:20252">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame129} />
                      </div>
                      <div className="h-[14.624px] relative shrink-0 w-[15.323px]" data-node-id="1:20254">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame129} />
                      </div>
                      <div className="h-[14.624px] relative shrink-0 w-[15.323px]" data-node-id="1:20256">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame129} />
                      </div>
                      <div className="h-[14.624px] relative shrink-0 w-[15.323px]" data-node-id="1:20258">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame129} />
                      </div>
                      <div className="h-[14.624px] relative shrink-0 w-[15.323px]" data-node-id="1:20260">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame129} />
                      </div>
                    </div>
                    <div className="absolute bg-white content-stretch drop-shadow-[0px_1.783px_2.228px_#00000026] flex flex-col items-start justify-center left-[19.61px] pl-[10.696px] pr-[218.38px] py-[15.153px] top-[504.5px] w-[304.84px]" data-node-id="1:20262">
                      <div className="content-stretch flex items-start relative shrink-0" data-node-id="1:20263">
                        <div className="relative shrink-0 size-[14.262px]" data-node-id="1:20264" data-name="ic:baseline-feedback">
                          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcBaselineFeedback} />
                        </div>
                        <p className="[word-break:break-word] absolute font-['Roboto'] font-normal leading-[14.262px] left-[24.96px] text-[#1f2430] text-[10px] top-0 whitespace-nowrap" data-node-id="1:20266" style={{ fontVariationSettings: '"wdth" 100' }}>
                          Add feedback
                        </p>
                      </div>
                    </div>
                    <AnimatedGoodTick nodeId="1:20267" initialSrc={imgGoodTick1} completedSrc={imgGoodTickActive} />
                  </div>
                </div>
              </div>
            </div>

      <ScreenLightbox
        isOpen={lightboxIdx !== null}
        onClose={() => setLightboxIdx(null)}
        src={lightboxIdx !== null ? WIREFRAME_SCREENS[lightboxIdx].src : ''}
        alt={lightboxIdx !== null ? WIREFRAME_SCREENS[lightboxIdx].label : ''}
        title={lightboxIdx !== null ? WIREFRAME_SCREENS[lightboxIdx].label : ''}
        onPrev={() =>
          setLightboxIdx((prev) =>
            prev !== null ? (prev - 1 + WIREFRAME_SCREENS.length) % WIREFRAME_SCREENS.length : null,
          )
        }
        onNext={() =>
          setLightboxIdx((prev) => (prev !== null ? (prev + 1) % WIREFRAME_SCREENS.length : null))
        }
      />
    </section>
  );
}
