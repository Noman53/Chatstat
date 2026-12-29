import { useEffect, useRef } from "react";

export default function BookMeeting() {
  const embedRef = useRef<HTMLDivElement>(null);
  // Reference HubSpot Meetings embed: container + embed script, which
  // creates the iframe and auto-sizes it to the widget height.
  useEffect(() => {
    const host = embedRef.current;
    if (!host) return;
    const container = document.createElement("div");
    container.className = "meetings-iframe-container";
    container.setAttribute(
      "data-src",
      "https://meetings.hubspot.com/lawrence-kusz/protecting-at-risk-youth?embed=true"
    );
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = "https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js";
    host.appendChild(container);
    host.appendChild(script);
    return () => { host.innerHTML = ""; };
  }, []);
  return (
    <div className="main-wrapper bg-white box-border">
      <section className="hero-section overflow-clip box-border block max-[991px]:bg-light-green max-[991px]:rounded-bl-[80px] max-[991px]:rounded-br-[80px]">
        <div className="w-layout-blockcontainer main-container w-container box-border block ml-[auto] mr-[auto] max-w-[1314px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[479px]:pl-[20px] max-[479px]:pr-[20px] min-[1440px]:max-w-[1312px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="hero-wrapper pricing items-center bg-light-green rounded-bl-[80px] rounded-br-[80px] box-border gap-x-[78px] flex auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] [justify-items:center] pb-[77px] pl-[70px] pt-[77px] gap-y-[78px] max-[991px]:pl-[0] max-[767px]:gap-x-[10px] max-[767px]:flex-col max-[767px]:flex-nowrap max-[767px]:pb-[60px] max-[767px]:pt-[60px] max-[767px]:gap-y-[10px] max-[479px]:items-stretch max-[479px]:justify-start max-[479px]:pb-[40px] max-[479px]:pt-[40px] min-[1440px]:pl-[80px]" data-anim="slideInTop" data-anim-delay="0" data-anim-media="main" data-anim-offset="0">
            <div className="hero-item-text-wrapper other box-border gap-x-[70px] flex flex-col flex-nowrap pb-[5px] gap-y-[70px] w-[51%] max-[991px]:w-[60%] max-[767px]:w-[100%] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px]">
              <div className="hero-heading-info-box other feature box-border gap-x-[40px] flex flex-col flex-nowrap mt-[-30px] gap-y-[40px] w-[650px] max-[991px]:w-[556px] max-[767px]:mt-[0] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px] max-[479px]:w-[100%]">
                <h1 className="heading-h1 m-[0] box-border text-[66px] font-[700] leading-[66px] max-[991px]:text-[48px] max-[991px]:leading-[1.2] max-[767px]:text-[42px] max-[767px]:leading-[42px] max-[479px]:leading-[1.1]">Book a <span className="green-text box-border text-brand-green">personalized demo.</span></h1>
                <div className="pricing-para-box-wrap box-border max-w-[490px] max-[767px]:max-w-[100%]">
                  <p className="pargraph-text other _20px box-border text-dark-green text-[20px] font-[400] leading-[1.2] mb-[0] mt-[0] max-[479px]:text-[18px] max-[479px]:leading-[1.3] max-[479px]:w-[100%]">We'll walk you through everything and answer any questions you have. We look forward to connecting with you and will get back to you shortly once your meeting is confirmed.</p>
                </div>
              </div>
            </div>
            <div className="hero-right-image-box other box-border w-[50%] max-[767px]:block max-[767px]:w-[100%]">
              <img alt="Hero Image" className="hero-image other parent [border:0px_none_currentcolor] box-border inline-block h-[100%] max-w-[100%] object-cover [transform:translate(-50px,-10px)scale(1.05)] align-middle w-[100%] max-[767px]:[transform:none] min-[1440px]:[transform:translate(-50px)]" loading="lazy" src="assets/69eefcb95203b1248359a9b1-pricingheader-1.webp" />
            </div>
          </div>
        </div>
      </section>
      <section className="book-a-demonstration box-border block pb-[79px] pt-[50px]">
        <div className="w-layout-blockcontainer main-container w-container box-border block ml-[auto] mr-[auto] max-w-[1314px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[479px]:pl-[20px] max-[479px]:pr-[20px] min-[1440px]:max-w-[1312px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="book-a-demonstration-wrapper box-border">
            <div className="top-heading-box-wrapper sub items-center box-border gap-x-[16px] flex flex-col flex-nowrap justify-center mb-[30px] gap-y-[16px] text-center">
              <h2 className="heading-h2 green box-border text-dark-green text-[42px] font-[700] leading-[45px] mb-[14px] mt-[0] max-[767px]:text-[32px] max-[479px]:text-[24px] max-[479px]:leading-[1.4] max-[479px]:mb-[0]">
                <span className="green-text box-border text-brand-green">Book a demonstration</span>
              </h2>
            </div>
            <div className="calendy-link-box box-border">
              <div className="w-embed w-iframe w-script box-border before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
                {/* Start of Meetings Embed Script */}
                <div ref={embedRef}></div>
                {/* End of Meetings Embed Script */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
