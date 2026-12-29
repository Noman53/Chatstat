// "Supported by" logo marquee. The strip repeats so the 120s linear
// keyframe loop (cs-marquee in styles/animations.css) is seamless.
const SCROLL_CLASS = "logo-scroll items-center box-border gap-x-[60px] flex justify-start relative gap-y-[60px]";
const BOX_CLASS = "logo-box flex-none items-center box-border gap-x-[60px] flex flex-row flex-nowrap justify-start gap-y-[60px] max-[479px]:gap-x-[30px] max-[479px]:gap-y-[30px] [animation:cs-marquee_120s_linear_infinite] [will-change:transform]";
const WRAPPER_CLASS = "logo-wrapper flex-none items-center box-border gap-x-[60px] flex justify-start ml-[0] gap-y-[60px] max-[479px]:gap-x-[30px] max-[479px]:gap-y-[30px]";
const OVERLAY_LEFT_CLASS = "overlay top-[0%] right-[auto] bottom-[0%] left-[0%] bg-[linear-gradient(90deg,white,transparent)] box-border absolute w-[200px] max-[479px]:w-[100px]";
const OVERLAY_RIGHT_CLASS = "overlay right top-[0%] right-[0%] bottom-[0%] left-[auto] bg-[linear-gradient(270deg,white,transparent)] box-border absolute w-[200px] max-[479px]:w-[100px]";

const LOGOS = [
  {
    "src": "assets/69e6f79c2d918079b22930c0-60f8b08b9e7827823619966c46e7affea24f3087.webp",
    "alt": "Telstra",
    "className": "logo [border:0px_none_currentcolor] flex-none box-border inline-block h-[50px] max-w-[100%] object-contain align-middle max-[479px]:h-[42px]"
  },
  {
    "src": "assets/69e6f79c6b7b89e226804602-186f34386d8dece87f98eb49cfc35fa91e6d4fe6.webp",
    "alt": "Text reading 'FINANCIAL REVIEW' in bold black capital letters.",
    "className": "logo mid [border:0px_none_currentcolor] flex-none box-border inline-block h-[40px] max-w-[100%] object-contain align-middle max-[479px]:h-[32px]"
  },
  {
    "src": "assets/69e6f79ca8514b6d3d9bc000-8da3cc9139d9ea47a4749eb77d635a46669317cc-1-.webp",
    "alt": "Illustration of a clipboard displaying a website layout with header, image placeholders, and text sections, alongside a person using a laptop.",
    "className": "logo [border:0px_none_currentcolor] flex-none box-border inline-block h-[50px] max-w-[100%] object-contain align-middle max-[479px]:h-[42px]"
  },
  {
    "src": "assets/69e6f79c6d4ca36a755037e5-fdc23946bf2af0fc82120f13b520f3b9fbc100c6.webp",
    "alt": "Deloitte company logo in black text.",
    "className": "logo mid [border:0px_none_currentcolor] flex-none box-border inline-block h-[40px] max-w-[100%] object-contain align-middle max-[479px]:h-[32px]"
  },
  {
    "src": "assets/69e6f79cafcb24bd8eca5416-195e946a47ad83b7db310d1500145f8b0928a9fa-1-.webp",
    "alt": "Text logo reading 'City of Gold Coast' in bold black letters.",
    "className": "logo big [border:0px_none_currentcolor] flex-none box-border inline-block h-[70px] max-w-[100%] object-contain align-middle max-[479px]:h-[50px]"
  },
  {
    "src": "assets/69e6f79c8a179d5a276a2140-b560fbb6db7c40418ceff84779bb8343c5986dbb.webp",
    "alt": "Black and white icon showing a smiling face wearing a headset with a microphone.",
    "className": "logo [border:0px_none_currentcolor] flex-none box-border inline-block h-[50px] max-w-[100%] object-contain align-middle max-[479px]:h-[42px]"
  },
  {
    "src": "assets/69e6f79c00a5f9877b15eb82-42cb9a5d5b33fd2c07098f62bc85d2c9ac78343d.webp",
    "alt": "QSEC company logo with a geometric diamond-shaped icon on the left.",
    "className": "logo [border:0px_none_currentcolor] flex-none box-border inline-block h-[50px] max-w-[100%] object-contain align-middle max-[479px]:h-[42px]"
  },
  {
    "src": "assets/69e6f79ce148edd4db86c915-4d4bc3b3de71d50d24c8eeffb383d0efe65ac716-1-.webp",
    "alt": "Black SXSW Sydney logo with an arrow pointing down and to the left.",
    "className": "logo mid [border:0px_none_currentcolor] flex-none box-border inline-block h-[40px] max-w-[100%] object-contain align-middle max-[479px]:h-[32px]"
  },
  {
    "src": "assets/69e6f79c811b82bc154e807c-1f56c493bde79ea4ba11901cfdc2629fbd42cd39-1-.webp",
    "alt": "Partially obscured text with the visible words: 'Media', 'leaders', and 'Unlocking great'.",
    "className": "logo [border:0px_none_currentcolor] flex-none box-border inline-block h-[50px] max-w-[100%] object-contain align-middle max-[479px]:h-[42px]"
  }
];

export default function LogoMarquee() {
  return (
    <div className={SCROLL_CLASS} data-w-id="6f605624-4f92-9f4e-356f-1a3c79211484">
      {[0, 1, 2].map((box) => (
        <div key={box} className={BOX_CLASS}>
          {[0, 1].map((wrap) => (
            <div key={wrap} className={WRAPPER_CLASS}>
              {LOGOS.map((logo) => (
                <img
                  key={logo.src + logo.alt}
                  alt={logo.alt}
                  className={logo.className}
                  loading="lazy"
                  src={logo.src}
                />
              ))}
            </div>
          ))}
        </div>
      ))}
      <div className={OVERLAY_LEFT_CLASS}></div>
      <div className={OVERLAY_RIGHT_CLASS}></div>
    </div>
  );
}
