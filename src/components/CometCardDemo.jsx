import { CometCard } from "./ui/comet-card";

export function CometCardDemo() {
  return (
    <div className="flex w-full justify-center">
      <CometCard className="w-full max-w-[620px]">
        <button
          type="button"
          className="flex w-full cursor-pointer flex-col items-stretch rounded-[16px] border-0 bg-[#1F2121] p-2 saturate-0 md:p-4"
          aria-label="View BrightLocal local search research infographic"
          style={{
            transformStyle: "preserve-3d",
            transform: "none",
            opacity: 1,
          }}
        >
          <div className="mx-2 flex-1">
            <div className="mt-2 w-full overflow-hidden rounded-[16px]">
              <img
                loading="lazy"
                decoding="async"
                className="block h-auto w-full rounded-[16px] bg-[#000000] object-contain contrast-75"
                alt="BrightLocal infographic: 84% of consumers searched for a local business in the last three months"
                src="https://brightlocal-corp-assets.s3.amazonaws.com/brightlocal-corp-2026/wp/uploads/2026/06/CSB_2026_Blog1_DataVisual1-1024x500.png"
                style={{
                  boxShadow: "rgba(0, 0, 0, 0.05) 0px 5px 6px 0px",
                  opacity: 1,
                }}
              />
            </div>
          </div>

          <div className="mt-2 flex flex-shrink-0 items-center justify-between px-3 py-2.5 font-mono text-white sm:px-4">
            <div className="text-xs">Consumer Search Behavior Survey 2026</div>
            <div className="text-xs text-gray-300 opacity-50">84%</div>
          </div>
        </button>
      </CometCard>
    </div>
  );
}
