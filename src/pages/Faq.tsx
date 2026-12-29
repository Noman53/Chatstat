import FaqItem from "../components/FaqItem";
import { FAQ_TABS } from "../data/faq";

export default function Faq() {
  return (
    <div className="main-wrapper bg-white box-border">
      <section className="hero-section overflow-clip box-border block max-[991px]:bg-light-green max-[991px]:rounded-bl-[80px] max-[991px]:rounded-br-[80px]">
        <div className="w-layout-blockcontainer main-container w-container box-border block ml-[auto] mr-[auto] max-w-[1314px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[479px]:pl-[20px] max-[479px]:pr-[20px] min-[1440px]:max-w-[1312px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="hero-wrapper other items-center bg-light-green rounded-bl-[80px] rounded-br-[80px] box-border gap-x-[16px] flex auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] [justify-items:center] pb-[77px] pl-[45px] pt-[77px] gap-y-[16px] max-[991px]:justify-start max-[991px]:pl-[0] max-[767px]:flex-col max-[767px]:flex-nowrap max-[767px]:pb-[60px] max-[767px]:pt-[60px] max-[479px]:pb-[40px] max-[479px]:pt-[40px] min-[1280px]:justify-start min-[1440px]:pl-[68px]" data-anim="slideInTop" data-anim-delay="0" data-anim-media="main" data-anim-offset="0">
            <div className="hero-item-text-wrapper box-border gap-x-[33px] flex flex-col flex-nowrap pb-[5px] gap-y-[33px] w-[51%] max-[991px]:gap-x-[17px] max-[991px]:gap-y-[17px] max-[767px]:w-[100%] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px]">
              <div className="hero-heading-info-box other box-border gap-x-[25px] flex flex-col flex-nowrap gap-y-[25px]">
                <h1 className="heading-h1 uni m-[0] box-border text-[64px] font-[700] leading-[66px] max-[991px]:leading-[1.2] max-[767px]:text-[42px] max-[767px]:leading-[42px] max-[479px]:text-[40px] max-[479px]:leading-[1.1]" data-w-id="4e03558f-ff67-9c0c-255a-0fc060da1513">Chatstat<br className="box-border" />Support<br className="box-border" /><span className="span-green box-border text-brand-green">Hub.</span></h1>
                <p className="pargraph-text other _20px box-border text-dark-green text-[20px] font-[400] leading-[1.2] mb-[0] mt-[0] max-[479px]:text-[18px] max-[479px]:leading-[1.3] max-[479px]:w-[100%]" data-w-id="054fff58-24ce-0879-6bc5-29914444649b">Your hub for clear, straightforward answers about our AI-driven social media monitoring tools.</p>
              </div>
              <div className="hero-middle-box box-border gap-x-[21px] flex flex-col flex-nowrap gap-y-[21px] max-[479px]:mt-[0]" data-w-id="1ef6e989-a1ee-7a79-5a5b-80e794091dde">
                <p className="pargraph-text _20px other box-border text-dark-green text-[20px] font-[400] leading-[1.2] mb-[0] mt-[0] max-[479px]:text-[18px] max-[479px]:leading-[1.3] max-[479px]:w-[100%]" data-w-id="40e67bfb-3b92-5f07-6ad9-80591fdeaba9">Here, you’ll find information about how our <br className="box-border" />technology works, details on Chatstat’s privacy and security practices, and dedicated guidance for parents, schools, universities, and workplaces using Chatstat.</p>
              </div>
            </div>
            <div className="hero-right-image-box other box-border w-[50%] max-[767px]:block max-[767px]:w-[100%]" data-w-id="9c8c7135-7f17-b1e2-dd9d-cacb8c72f893">
              <img alt="Hero Image" className="hero-image other faq rounded-[8px] [border:0px_none_currentcolor] overflow-hidden bg-transparent box-border inline-block h-[100%] ml-[0] mr-[0] max-w-[100%] object-cover [transform:translate(-65px,-5px)scale(1.2)] align-middle w-[100%] max-[767px]:[transform:none]" loading="lazy" src="assets/69f6b45f21baeefe3b1d7636-layer-2-4-.webp" />
            </div>
          </div>
        </div>
      </section>
      <section className="faq-section box-border block pb-[80px] pt-[80px] max-[767px]:pb-[50px] max-[767px]:pt-[50px] max-[479px]:pt-[0]">
        <div className="faq-wrapper-box box-border max-[479px]:mt-[54px]">
          <div className="tabs-block box-border">
            <div className="w-tabs box-border relative before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]" data-current="Tab 1" data-duration-in="0" data-duration-out="0" data-easing="linear">
              <div className="main-container tabs faq w-tab-menu rounded-[8px] overflow-visible items-center bg-transparent box-border gap-x-[50px] flex flex-row flex-wrap auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] justify-center mb-[150px] ml-[auto] mr-[auto] max-w-[1000px] pl-[50px] pr-[50px] relative gap-y-[20px] text-center w-[100%] max-[991px]:mb-[100px] max-[991px]:pl-[30px] max-[991px]:pr-[30px] max-[767px]:mb-[50px] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:gap-x-[20px] max-[479px]:pl-[20px] max-[479px]:pr-[20px] max-[479px]:gap-y-[10px] min-[1440px]:pl-[0] min-[1440px]:pr-[0] min-[1920px]:gap-x-[70px]">
                <a className="tab-link _1-0 w-inline-block w-tab-link w--current group/tab pt-[9px] pr-[16px] pb-[8px] pl-[16px] [border-bottom:4px_solid_transparent] items-center bg-transparent box-border text-dark-green cursor-pointer flex flex-col flex-nowrap text-[24px] font-[700] justify-center leading-[1.2] max-w-[100%] relative text-center no-underline [transition:all_.3s] align-top max-[991px]:text-[18px] max-[479px]:pt-[0] max-[479px]:pr-[10px] max-[479px]:pb-[6px] max-[479px]:pl-[10px] max-[479px]:text-[16px] hover:[outline:0px_none_currentcolor] focus:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor] focus-visible:[outline:0px_none_currentcolor] [&.w--current]:[border-bottom-color:#66ce74] [&.w--current]:text-brand-green [&.w--current]:[transition-duration:.2s]" data-w-tab="Tab 1">
                  <div className="box-border">Getting started</div>
                  <div className="link-underline top-[auto] right-[auto] bottom-[-4px] left-[auto] bg-brand-green box-border h-[4px] absolute [transition:width_.5s_ease] w-[0%] group-hover/tab:[width:100%]"></div>
                </a>
                <a className="tab-link _1-0 w-inline-block w-tab-link group/tab pt-[9px] pr-[16px] pb-[8px] pl-[16px] [border-bottom:4px_solid_transparent] items-center bg-transparent box-border text-dark-green cursor-pointer flex flex-col flex-nowrap text-[24px] font-[700] justify-center leading-[1.2] max-w-[100%] relative text-center no-underline [transition:all_.3s] align-top max-[991px]:text-[18px] max-[479px]:pt-[0] max-[479px]:pr-[10px] max-[479px]:pb-[6px] max-[479px]:pl-[10px] max-[479px]:text-[16px] hover:[outline:0px_none_currentcolor] focus:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor] focus-visible:[outline:0px_none_currentcolor] [&.w--current]:[border-bottom-color:#66ce74] [&.w--current]:text-brand-green [&.w--current]:[transition-duration:.2s]" data-w-tab="Tab 2">
                  <div className="box-border">How to use</div>
                  <div className="link-underline top-[auto] right-[auto] bottom-[-4px] left-[auto] bg-brand-green box-border h-[4px] absolute [transition:width_.5s_ease] w-[0%] group-hover/tab:[width:100%]"></div>
                </a>
                <a className="tab-link _1-0 w-inline-block w-tab-link group/tab pt-[9px] pr-[16px] pb-[8px] pl-[16px] [border-bottom:4px_solid_transparent] items-center bg-transparent box-border text-dark-green cursor-pointer flex flex-col flex-nowrap text-[24px] font-[700] justify-center leading-[1.2] max-w-[100%] relative text-center no-underline [transition:all_.3s] align-top max-[991px]:text-[18px] max-[479px]:pt-[0] max-[479px]:pr-[10px] max-[479px]:pb-[6px] max-[479px]:pl-[10px] max-[479px]:text-[16px] hover:[outline:0px_none_currentcolor] focus:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor] focus-visible:[outline:0px_none_currentcolor] [&.w--current]:[border-bottom-color:#66ce74] [&.w--current]:text-brand-green [&.w--current]:[transition-duration:.2s]" data-w-tab="Tab 3">
                  <div className="box-border">Parenting Support</div>
                  <div className="link-underline top-[auto] right-[auto] bottom-[-4px] left-[auto] bg-brand-green box-border h-[4px] absolute [transition:width_.5s_ease] w-[0%] group-hover/tab:[width:100%]"></div>
                </a>
                <a className="tab-link _1-0 w-inline-block w-tab-link group/tab pt-[9px] pr-[16px] pb-[8px] pl-[16px] [border-bottom:4px_solid_transparent] items-center bg-transparent box-border text-dark-green cursor-pointer flex flex-col flex-nowrap text-[24px] font-[700] justify-center leading-[1.2] max-w-[100%] relative text-center no-underline [transition:all_.3s] align-top max-[991px]:text-[18px] max-[479px]:pt-[0] max-[479px]:pr-[10px] max-[479px]:pb-[6px] max-[479px]:pl-[10px] max-[479px]:text-[16px] hover:[outline:0px_none_currentcolor] focus:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor] focus-visible:[outline:0px_none_currentcolor] [&.w--current]:[border-bottom-color:#66ce74] [&.w--current]:text-brand-green [&.w--current]:[transition-duration:.2s]" data-w-tab="Tab 4">
                  <div className="box-border">Privacy & Security</div>
                  <div className="link-underline top-[auto] right-[auto] bottom-[-4px] left-[auto] bg-brand-green box-border h-[4px] absolute [transition:width_.5s_ease] w-[0%] group-hover/tab:[width:100%]"></div>
                </a>
                <a className="tab-link _1-0 w-inline-block w-tab-link group/tab pt-[9px] pr-[16px] pb-[8px] pl-[16px] [border-bottom:4px_solid_transparent] items-center bg-transparent box-border text-dark-green cursor-pointer flex flex-col flex-nowrap text-[24px] font-[700] justify-center leading-[1.2] max-w-[100%] relative text-center no-underline [transition:all_.3s] align-top max-[991px]:text-[18px] max-[479px]:pt-[0] max-[479px]:pr-[10px] max-[479px]:pb-[6px] max-[479px]:pl-[10px] max-[479px]:text-[16px] max-[479px]:[grid-area:span_1/span_2/span_1/span_2] hover:[outline:0px_none_currentcolor] focus:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor] focus-visible:[outline:0px_none_currentcolor] [&.w--current]:[border-bottom-color:#66ce74] [&.w--current]:text-brand-green [&.w--current]:[transition-duration:.2s]" data-w-tab="Tab 5" id="w-node-b52d1a57-e1b3-7e46-91b3-d2c75cc3262b-18d368c4">
                  <div className="box-border">Troubleshooting</div>
                  <div className="link-underline top-[auto] right-[auto] bottom-[-4px] left-[auto] bg-brand-green box-border h-[4px] absolute [transition:width_.5s_ease] w-[0%] group-hover/tab:[width:100%]"></div>
                </a>
              </div>
              <div className={"tabs-content w-tab-content overflow-visible box-border block relative"}>
                {FAQ_TABS.map((tab) => (
                  <div
                    key={tab.id}
                    className={tab.active ? "tab-container normal w-tab-pane w--tab-active rounded-[60px] bg-transparent box-border hidden pb-[0] pt-[0] relative max-[479px]:rounded-[30px] [&.w--tab-active]:block" : "tab-container normal w-tab-pane rounded-[60px] bg-transparent box-border hidden pb-[0] pt-[0] relative max-[479px]:rounded-[30px] [&.w--tab-active]:block"}
                    data-w-tab={tab.id}
                  >
                    <div className={tab.containerClass}>
                      <div className={"main-faq-wrap box-border gap-x-[178px] flex flex-col flex-nowrap gap-y-[178px]"}>
                        <div className={"faq-content-with-heading-box box-border gap-x-[41px] flex flex-col flex-nowrap gap-y-[41px]"}>
                          <div className={"top-heading-box-wrapper items-center box-border flex justify-center text-center"} {...tab.headingAttrs}>
                            <h2 className={"heading-h2 green box-border text-dark-green text-[42px] font-[700] leading-[45px] mb-[14px] mt-[0] max-[767px]:text-[32px] max-[479px]:text-[24px] max-[479px]:leading-[1.4] max-[479px]:mb-[0]"}>
                              <span className={"green-text box-border text-brand-green"}>{tab.heading}</span>
                            </h2>
                          </div>
                          <div className={"faq-each-single-item box-border gap-x-[10px] flex flex-col flex-nowrap gap-y-[10px]"}>
                            {tab.items.map((item, i) => (
                              <FaqItem key={i} {...item} />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
