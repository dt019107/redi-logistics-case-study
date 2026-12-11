import { useEffect, useState } from 'react';

interface AnimatedGoodTickProps {
  nodeId: string;
  initialSrc: string;
  completedSrc: string;
  className?: string;
}

/**
 * Recreates Figma interaction 54:1526:
 * Preserves the exact initial Lo-Fi asset on render and triggers the 300ms
 * AFTER_DELAY -> CHANGE_TO 1:2118 state swap when activated, clicking again to reset.
 */
export function AnimatedGoodTick({
  nodeId,
  initialSrc,
  completedSrc,
  className = 'absolute left-[calc(25%+28.52px)] size-[115.875px] top-[138.16px]',
}: AnimatedGoodTickProps) {
  const [completed, setCompleted] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => {
      setCompleted(true);
      setPending(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [pending]);

  const handleClick = () => {
    if (completed) {
      setCompleted(false);
      setPending(false);
    } else {
      setPending(true);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={completed}
      aria-label="Toggle confirmation checkmark state"
      className={`${className} cursor-pointer bg-transparent border-0 p-0 rounded-full`}
      data-node-id={nodeId}
      data-name="Good Tick"
    >
      <img
        alt=""
        className="absolute block inset-0 max-w-none size-full"
        src={completed ? completedSrc : initialSrc}
      />
    </button>
  );
}

interface PaymentMethodOption {
  cardNodeId: string;
  radioNodeId: string;
  titleNodeId: string;
  subtitleNodeId: string;
  title: string;
  subtitle: string;
  topClass: string;
  leftClass: string;
}

interface PaymentMethodSelectorProps {
  defaultSelectedSrc: string;
  hoverSrc: string;
  pressedSrc: string;
}

const PAYMENT_OPTIONS: PaymentMethodOption[] = [
  {
    cardNodeId: '1:19507',
    radioNodeId: '1:19508',
    titleNodeId: '1:19511',
    subtitleNodeId: '1:19513',
    title: 'Pay with wallet',
    subtitle: 'complete the payment using your e wallet',
    topClass: 'top-[155.09px]',
    leftClass: 'left-[21.39px]',
  },
  {
    cardNodeId: '1:19514',
    radioNodeId: '1:19515',
    titleNodeId: '1:19518',
    subtitleNodeId: '1:19520',
    title: 'Credit / debit card',
    subtitle: 'add new card',
    topClass: 'top-[240.66px]',
    leftClass: 'left-[21.39px]',
  },
  {
    cardNodeId: '1:19521',
    radioNodeId: '1:19522',
    titleNodeId: '1:19525',
    subtitleNodeId: '1:19527',
    title: '**** **** 3323',
    subtitle: 'remove card',
    topClass: 'top-[324.45px]',
    leftClass: 'left-[20.5px]',
  },
];

/**
 * Recreates Figma Radio button interactions on nodes 1:19508, 1:19515, 1:19522:
 * - ON_HOVER -> CHANGE_TO 1:2150 (INSTANT)
 * - ON_PRESS -> CHANGE_TO 1:2153 (SMART_ANIMATE 300ms cubic-bezier(0, 0, 0.58, 1))
 * - ON_CLICK -> CHANGE_TO 1:2141 / toggle active payment option
 */
export function PaymentMethodSelector({
  defaultSelectedSrc,
  hoverSrc,
  pressedSrc,
}: PaymentMethodSelectorProps) {
  const [unselectedSet, setUnselectedSet] = useState<Record<number, boolean>>({});
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pressedIdx, setPressedIdx] = useState<number | null>(null);

  const toggleOption = (idx: number) => {
    setUnselectedSet((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  return (
    <>
      {PAYMENT_OPTIONS.map((opt, idx) => {
        const isSelected = !unselectedSet[idx];
        const isHovered = hoveredIdx === idx;
        const isPressed = pressedIdx === idx;

        const iconSrc = isPressed
          ? pressedSrc
          : isHovered
            ? hoverSrc
            : defaultSelectedSrc;

        return (
          <button
            type="button"
            key={opt.cardNodeId}
            onClick={() => toggleOption(idx)}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => {
              setHoveredIdx((h) => (h === idx ? null : h));
              setPressedIdx((p) => (p === idx ? null : p));
            }}
            onMouseDown={() => setPressedIdx(idx)}
            onMouseUp={() => setPressedIdx((p) => (p === idx ? null : p))}
            aria-pressed={isSelected}
            className={`absolute bg-white content-stretch cursor-pointer drop-shadow-[0px_1.783px_2.228px_#00000026] flex gap-[7.131px] items-center ${opt.leftClass} pl-[7.131px] pr-[80.221px] py-[21.392px] ${opt.topClass} w-[303.949px] border-0 text-left`}
            data-node-id={opt.cardNodeId}
          >
            <div
              className="content-stretch cursor-pointer flex items-center relative shrink-0"
              data-node-id={opt.radioNodeId}
              data-name="Radio button"
              style={{
                transition: 'transform 300ms cubic-bezier(0, 0, 0.58, 1), opacity 300ms cubic-bezier(0, 0, 0.58, 1)',
                transform: isPressed ? 'scale(0.92)' : 'scale(1)',
              }}
            >
              {isSelected || isHovered || isPressed ? (
                <div className="relative shrink-0 size-[10.696px]">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={iconSrc} />
                </div>
              ) : (
                <div className="border border-[#3d93f9] border-solid relative rounded-[9999px] shrink-0 size-[10.696px]" />
              )}
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0">
              <div className="content-stretch flex items-start relative shrink-0">
                <p
                  className="[word-break:break-word] font-['Roboto'] font-normal leading-[17.827px] relative shrink-0 text-[#1f2430] text-[14px] text-center whitespace-nowrap"
                  data-node-id={opt.titleNodeId}
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  {opt.title}
                </p>
              </div>
              <div className="content-stretch flex items-start relative shrink-0">
                <p
                  className="[word-break:break-word] font-['Roboto'] font-normal leading-[14.262px] relative shrink-0 text-[#1f2430] text-[10px] text-center whitespace-nowrap"
                  data-node-id={opt.subtitleNodeId}
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  {opt.subtitle}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </>
  );
}
