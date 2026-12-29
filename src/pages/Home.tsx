import LogoMarquee from "../components/LogoMarquee";
import TestimonialCard from "../components/TestimonialCard";
import type { Testimonial } from "../components/TestimonialCard";
import { PrimaryButton, PrimaryV2Button, SecondaryButton } from "../components/Buttons";

const TESTIMONIALS: Testimonial[] = [
  {
    "quote": "“Chatstat changed how we manage online safety. Its AI alerts let me address risks early and connect better with my kids. I trust them to help protect what matters most.”",
    "name": "Jessica,",
    "role": "Mother of 2",
    "image": "assets/69e5cc7e31f1249e9d7824ec-profile-images-for-testimonials-jessica-1.webp"
  },
  {
    "quote": "“Since using Chatstat, we’ve seen fewer cyberbullying cases and better student well-being. Its AI monitoring helps us address issues early and foster a safer, more supportive school environment.”",
    "name": "Andrew,",
    "role": "Father of 2",
    "image": "assets/69e5cd1467267367604709ca-profile-images-for-testimonials-andrew-1.webp"
  },
  {
    "quote": "“Chatstat has transformed how we monitor digital wellbeing across our organization. The Healthcheck gives us early visibility into emerging risks without compromising employee privacy.”",
    "name": "Samantha,",
    "role": "HR & Compliance Manager",
    "image": "assets/69e5cd15214648535a8e487b-profile-images-for-testimonials-samantha-1.webp"
  }
];

export default function Home() {
  return (
    <div className="main-wrapper bg-white box-border">
      <section className="hero-section overflow-clip box-border block max-[991px]:bg-light-green max-[991px]:rounded-bl-[80px] max-[991px]:rounded-br-[80px]">
        <div className="w-layout-blockcontainer main-container w-container box-border block ml-[auto] mr-[auto] max-w-[1314px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[479px]:pl-[20px] max-[479px]:pr-[20px] min-[1440px]:max-w-[1312px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="hero-wrapper items-center bg-light-green rounded-bl-[80px] rounded-br-[80px] box-border gap-x-[16px] flex auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] [justify-items:center] pb-[77px] pl-[45px] pt-[77px] gap-y-[16px] max-[991px]:pl-[0] max-[767px]:pb-[60px] max-[767px]:pt-[60px] max-[479px]:items-stretch max-[479px]:flex-col max-[479px]:flex-nowrap max-[479px]:justify-start max-[479px]:pb-[40px] max-[479px]:pt-[40px] min-[1440px]:pl-[68px]" data-anim="slideInTop" data-anim-delay="0" data-anim-media="main" data-anim-offset="0">
            <div className="hero-item-text-wrapper box-border gap-x-[33px] flex flex-col flex-nowrap pb-[5px] gap-y-[33px] w-[51%] max-[991px]:gap-x-[17px] max-[991px]:gap-y-[17px] max-[767px]:w-[100%] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px]">
              <div className="hero-heading-info-box box-border gap-x-[20px] flex flex-col flex-nowrap gap-y-[20px]">
                <h1 className="heading-h1 m-[0] box-border text-[66px] font-[700] leading-[66px] max-[991px]:text-[48px] max-[991px]:leading-[1.2] max-[767px]:text-[42px] max-[767px]:leading-[42px] max-[479px]:leading-[1.1]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="main" data-anim-offset="0" data-w-id="4e03558f-ff67-9c0c-255a-0fc060da1513">Discover a new kind of <span className="green-text box-border text-brand-green">online{'\u2028'}protection.</span></h1>
                <p className="pargraph-text hero box-border text-dark-green text-[20px] font-[700] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[18px] max-[479px]:leading-[1.5] max-[479px]:max-w-[180px] max-[479px]:w-[100%]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="main" data-anim-offset="0" data-w-id="054fff58-24ce-0879-6bc5-29914444649b">Transparent. Tailored insight. Real connection. {'\u2028'}{'\u2028'}{'\u2028'}</p>
                <div className="hero-image-box-wrap for-mobile box-border hidden max-[767px]:flex">
                  <img alt="Hero Image" className="hero-image for-mobile [border:0px_none_currentcolor] box-border inline-block h-[100%] max-w-[100%] object-cover [transform:translate(-42px)scale(1.32)] align-middle w-[100%] max-[991px]:[transform:scale(1.32)] max-[767px]:[transform:scale(1.35)] max-[479px]:mt-[-35px] max-[479px]:[transform:translate(-5px)scale(1.3)]" loading="lazy" src="assets/69e489390198fa753bdee747-website-header-update-1.webp" />
                </div>
              </div>
              <div className="hero-middle-box box-border gap-x-[21px] flex flex-col flex-nowrap gap-y-[21px] max-[479px]:mt-[0]" data-w-id="1ef6e989-a1ee-7a79-5a5b-80e794091dde">
                <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]" data-anim="slideInBottom" data-anim-delay="200" data-anim-media="main" data-anim-offset="0" data-w-id="40e67bfb-3b92-5f07-6ad9-80591fdeaba9">Experience Chatstat in action now:</p>
                <div className="button-box-wrap box-border gap-x-[10px] flex gap-y-[10px] max-[991px]:items-start max-[991px]:flex-col max-[991px]:flex-nowrap max-[991px]:justify-between max-[767px]:justify-start max-[479px]:mb-[10px]" data-anim="slideInBottom" data-anim-delay="300" data-anim-media="main" data-anim-offset="0" data-w-id="c5da1d0b-d3ae-8a51-5ca6-64dd44d014ab">
                  <PrimaryButton label={"Activate free trial"} className={"primary-btn---default w-inline-block group/btn pt-[17px] pr-[76px] pb-[17px] pl-[30px] rounded-[38.29px] [border:1px_solid_#66ce74] overflow-clip items-center bg-white box-border text-dark-green flex text-[16px] justify-start max-w-[100%] min-h-[57px] relative no-underline [transition:color_.3s_ease] hover:[outline:0px_none_currentcolor] hover:text-white active:[outline:0px_none_currentcolor]"} textClassName={"btn-text full box-border relative whitespace-nowrap z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box m-[4px] p-[10px] top-[-2%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-green box-border flex h-[48px] justify-center absolute [transition:background-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:bg-white"} fillClassName={"primary-btn-color inset-[0%] bg-brand-green box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="97a03b4f-c036-10ac-e556-c6ecca26dba9" data-wf--primary-btn---default--variant="base" href="https://family.chatstat.com/" target="_blank" />
                  <SecondaryButton label={"Free social health check"} className={"secondary-btn---default w-inline-block group/btn pt-[7.5px] pr-[84px] pb-[7.5px] pl-[40px] rounded-[38.29px] [border:1px_solid_#2d96ff] overflow-clip flex-none items-center bg-white box-border text-dark-green flex text-[16px] justify-start max-w-[230px] min-h-[57px] relative text-center no-underline [transition:color_.3s_ease] hover:[outline:0px_none_currentcolor] hover:text-white active:[outline:0px_none_currentcolor]"} textClassName={"btn-text box-border relative z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box seondary m-[4px] p-[10px] top-[-2%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-blue box-border flex h-[48px] justify-center absolute [transition:background-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:bg-white"} fillClassName={"primary-btn-color secondary inset-[0%] bg-brand-blue box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="f96a60cc-1514-afb2-9b57-e78b7b1c0df9" href="https://health-check.chatstat.com/" target="_blank" />
                </div>
              </div>
              <div className="app-label-section box-border gap-x-[20px] flex flex-col flex-nowrap gap-y-[20px]" data-anim="slideInBottom" data-anim-delay="500" data-anim-media="main" data-anim-offset="0" data-w-id="c02b4b96-5bb0-5d4d-7430-4eef39fafef2">
                <p className="pargraph-text app box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:hidden max-[479px]:leading-[1.5]">Download our parent app:</p>
                <div className="app-image box-border gap-x-[10px] flex gap-y-[10px] max-[479px]:items-start max-[479px]:flex-row max-[479px]:flex-nowrap max-[479px]:justify-start">
                  <a className="app-link w-inline-block bg-[#0000] box-border inline-block max-w-[100%] underline [transition:all_.3s] hover:[outline:0px_none_currentcolor] hover:[transform:scale(1.05)] active:[outline:0px_none_currentcolor]" href="https://apps.apple.com/au/app/chatstat-teen-safety-app/id6468758918" target="_blank">
                    <img alt="App Store" className="download-icon [border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle max-[479px]:h-[50px]" loading="lazy" src="assets/69e487648fafb65f88ae0604-group-34.webp" />
                  </a>
                  <a className="app-link w-inline-block bg-[#0000] box-border inline-block max-w-[100%] underline [transition:all_.3s] hover:[outline:0px_none_currentcolor] hover:[transform:scale(1.05)] active:[outline:0px_none_currentcolor]" href="https://play.google.com/store/apps/details?id=com.chatstat.family.twa" target="_blank">
                    <img alt="Google Play" className="download-icon [border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle max-[479px]:h-[50px]" loading="lazy" src="assets/69e48763d05c90c1c9ca4cc7-googleplaybutton.webp" />
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-right-image-box box-border w-[50%] max-[767px]:hidden" data-anim="growIn" data-anim-delay="300" data-anim-media="main" data-anim-offset="0" data-w-id="9c8c7135-7f17-b1e2-dd9d-cacb8c72f893">
              <img alt="Hero Image" className="hero-image home [border:0px_none_currentcolor] box-border inline-block h-[100%] max-w-[100%] object-cover [transform:translate(-75px,-16px)scale(1.4)] align-middle w-[100%]" loading="lazy" src="assets/69f2e91f42e30302afe9092d-website-header-update-1-1-.webp" />
            </div>
          </div>
        </div>
      </section>
      <section className="the-chatstat-difference-section box-border block pb-[40px] pt-[40px] max-[479px]:pt-[60px]">
        <div className="w-layout-blockcontainer main-container gap-87px w-container overflow-visible box-border block ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="the-chatstat-difference-wrapper box-border gap-x-[42px] flex flex-col flex-nowrap gap-y-[42px]">
            <div className="top-heading-box-wrapper items-center box-border flex justify-center text-center">
              <h2 className="heading-h2 green box-border text-dark-green text-[42px] font-[700] leading-[45px] mb-[14px] mt-[0] max-[767px]:text-[32px] max-[479px]:text-[24px] max-[479px]:leading-[1.4] max-[479px]:mb-[0]">The Chatstat Difference:</h2>
            </div>
            <div className="safety-info-box-wrapper box-border gap-x-[52px] grid auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] gap-y-[52px] max-[767px]:gap-x-[40px] max-[767px]:grid-cols-[1fr] max-[767px]:gap-y-[40px] max-[479px]:gap-x-[30px] max-[479px]:gap-y-[30px]">
              <div className="safety-info-box-wrap box-border gap-x-[35px] flex flex-col flex-nowrap auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto_auto] gap-y-[35px]" data-anim="slideInLeft" data-anim-delay="100" data-anim-media="all" data-anim-offset="10" data-reveal="1" data-w-id="c16f365f-ee3a-07c6-5c9c-7f3225ad2eeb">
                <div className="text-box-safety box-border">
                  <h2 className="heading-h1 section box-border text-[66px] font-[700] leading-[66px] mb-[0] mt-[0] max-[991px]:text-[48px] max-[991px]:leading-[1.2] max-[767px]:text-[42px] max-[767px]:leading-[42px] max-[479px]:text-[36px] max-[479px]:leading-[1.1]">Safety without <span className="green-text box-border text-brand-green">surveillance.</span></h2>
                </div>
                <div className="safety-text-box-wrap items-start box-border gap-x-[20px] flex flex-col flex-nowrap justify-start gap-y-[20px] max-[479px]:leading-[1.4]">
                  <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">Social monitoring can be a difficult balance to get right.</p>
                  <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">At Chatstat, we prioritize relationships over restrictions by empowering guardians with the right information and encouraging the right conversations at the right time before problems arise.</p>
                </div>
              </div>
              <div className="safety-info-box-wrap box-border gap-x-[35px] flex flex-col flex-nowrap auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto_auto] gap-y-[35px]" data-anim="growIn" data-anim-delay="100" data-anim-media="all" data-anim-offset="10" data-reveal="1" data-w-id="ee2c5143-ac04-0c9c-f3a0-c3aa129af561">
                <img alt="Safety Image" className="safety-image [border:0px_none_currentcolor] overflow-visible box-border inline-block h-[100%] max-w-[100%] object-cover [transform:scale(1.2)] align-middle w-[100%] max-[991px]:[transform:scale(.8)] max-[767px]:[transform:none]" loading="lazy" src="assets/69e491900887e0bfad019e5a-layer-2.webp" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="supported-by-section box-border block pb-[65px] pt-[65px] max-[479px]:pt-[40px] min-[1440px]:pt-[43px]">
        <div className="w-layout-blockcontainer main-container w-container box-border block ml-[auto] mr-[auto] max-w-[1314px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[479px]:pl-[20px] max-[479px]:pr-[20px] min-[1440px]:max-w-[1312px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="supported-by-wrapper overflow-clip box-border gap-x-[42px] flex flex-col flex-nowrap gap-y-[42px] max-[479px]:gap-x-[30px] max-[479px]:gap-y-[30px]">
            <div className="top-heading-box-wrapper items-center box-border flex justify-center text-center">
              <h2 className="heading-h2 _36px dark-g box-border text-dark-green text-[36px] font-[700] leading-[1.2] mb-[0] mt-[0] max-[479px]:text-[24px]">Supported by</h2>
            </div>
            <LogoMarquee />
          </div>
        </div>
      </section>
      <section className="services-section rounded-[80px] bg-brand-green box-border block pb-[43px] pt-[52px]" data-w-id="2d9f13fa-46f5-ba50-4ec2-6b870a8e02f8">
        <div className="w-layout-blockcontainer main-container gap-87px w-container overflow-visible box-border block ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="services-item-wrapper box-border">
            <div className="card-item-box-wrapper box-border gap-x-[21px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] gap-y-[21px] max-[991px]:flex-row max-[991px]:flex-wrap max-[991px]:grid-cols-[1fr_1fr] max-[991px]:gap-y-[60px] max-[767px]:gap-x-[60px] max-[767px]:grid-cols-[1fr]">
              <div className="servcies-item-card box-border gap-x-[28px] flex flex-col flex-nowrap gap-y-[28px]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="main" data-anim-offset="10" data-w-id="04ec94b3-72b2-4670-989b-6b94d8675878">
                <div className="top-image-box-wrapper box-border relative">
                  <img alt="services image" className="services-image [border:0px_none_currentcolor] box-border inline-block h-[100%] max-w-[100%] object-cover align-middle w-[100%]" loading="lazy" src="assets/69e4970909a930b7eca4c9b3-frame-1-1-.webp" />
                  <div className="services-main-label-box top-[auto] right-[0%] bottom-[8%] left-[1.5%] box-border flex absolute">
                    <div className="label-box-servcies py-[8px] px-[20px] rounded-[38.29px] bg-bright-yellow box-border text-dark-green text-[16px] font-[700] max-[479px]:text-[12px] max-[479px]:leading-[1.1] max-[479px]:pl-[12px] max-[479px]:pr-[12px]">
                      <div className="box-border">Closer Families</div>
                    </div>
                  </div>
                </div>
                <div className="services-card-info-box items-start box-border gap-x-[50px] flex flex-col flex-nowrap h-[100%] justify-start gap-y-[50px] max-[479px]:gap-x-[30px] max-[479px]:gap-y-[30px]">
                  <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">From bullying to explicit content, Chatstat helps parents spot risks early and protect their child’s well-being.</p>
                  <div className="button-wrap-box box-border mt-[auto]">
                    <PrimaryV2Button label={"For Parents"} className={"primary-v2-btn w-inline-block group/btn pt-[17px] pr-[76px] pb-[17px] pl-[30px] rounded-[38.29px] [border:1px_solid_#66ce74] overflow-clip items-center bg-white box-border text-dark-green flex text-[20px] font-[400] justify-start max-w-[100%] relative no-underline [transition:background-color_.3s_ease] hover:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor]"} textClassName={"btn-text box-border relative z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box m-[4px] p-[10px] top-[-2%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-green box-border flex h-[48px] justify-center absolute [outline:2px_solid_transparent] [transition:background-color_.3s_ease,outline-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:[outline-color:white]"} fillClassName={"primary-btn-color v2 inset-[0%] bg-light-green box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="f22b8b21-d68e-6a19-19c0-49afd1ae1fad" href="#/solutions/parents" />
                  </div>
                </div>
              </div>
              <div className="servcies-item-card box-border gap-x-[28px] flex flex-col flex-nowrap gap-y-[28px]" data-anim="slideInBottom" data-anim-delay="200" data-anim-media="main" data-anim-offset="10" data-w-id="8f1d7dbb-ff53-cf25-1da6-681f3dd67669">
                <div className="top-image-box-wrapper box-border relative">
                  <img alt="services image" className="services-image [border:0px_none_currentcolor] box-border inline-block h-[100%] max-w-[100%] object-cover align-middle w-[100%]" loading="lazy" src="assets/69e498b0170f6066edd7c2f5-frame-3-2-.webp" />
                  <div className="services-main-label-box top-[auto] right-[0%] bottom-[8%] left-[1.5%] box-border flex absolute">
                    <div className="label-box-servcies py-[8px] px-[20px] rounded-[38.29px] bg-bright-yellow box-border text-dark-green text-[16px] font-[700] max-[479px]:text-[12px] max-[479px]:leading-[1.1] max-[479px]:pl-[12px] max-[479px]:pr-[12px]">
                      <div className="box-border">Stronger Workplaces</div>
                    </div>
                  </div>
                </div>
                <div className="services-card-info-box items-start box-border gap-x-[50px] flex flex-col flex-nowrap h-[100%] justify-start gap-y-[50px] max-[479px]:gap-x-[30px] max-[479px]:gap-y-[30px]">
                  <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">Chatstat helps HR and leaders read team sentiment early, preventing burnout and protecting healthy relationships.</p>
                  <div className="button-wrap-box box-border mt-[auto]">
                    <PrimaryV2Button label={"For Workplaces"} className={"primary-v2-btn w-inline-block group/btn pt-[17px] pr-[76px] pb-[17px] pl-[30px] rounded-[38.29px] [border:1px_solid_#66ce74] overflow-clip items-center bg-white box-border text-dark-green flex text-[20px] font-[400] justify-start max-w-[100%] relative no-underline [transition:background-color_.3s_ease] hover:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor]"} textClassName={"btn-text box-border relative z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box m-[4px] p-[10px] top-[-2%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-green box-border flex h-[48px] justify-center absolute [outline:2px_solid_transparent] [transition:background-color_.3s_ease,outline-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:[outline-color:white]"} fillClassName={"primary-btn-color v2 inset-[0%] bg-light-green box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="f22b8b21-d68e-6a19-19c0-49afd1ae1fad" href="#/solutions/workplaces" />
                  </div>
                </div>
              </div>
              <div className="servcies-item-card box-border gap-x-[28px] flex flex-col flex-nowrap gap-y-[28px]" data-anim="slideInBottom" data-anim-delay="300" data-anim-media="main" data-anim-offset="10" data-w-id="588975c1-b288-da34-225a-39afa149c1c9">
                <div className="top-image-box-wrapper box-border relative">
                  <img alt="services image" className="services-image [border:0px_none_currentcolor] box-border inline-block h-[100%] max-w-[100%] object-cover align-middle w-[100%]" loading="lazy" src="assets/69e498b14b3f1d2e9646bd26-frame-2-1-.webp" />
                  <div className="services-main-label-box top-[auto] right-[0%] bottom-[8%] left-[1.5%] box-border flex absolute">
                    <div className="label-box-servcies py-[8px] px-[20px] rounded-[38.29px] bg-bright-yellow box-border text-dark-green text-[16px] font-[700] max-[479px]:text-[12px] max-[479px]:leading-[1.1] max-[479px]:pl-[12px] max-[479px]:pr-[12px]">
                      <div className="box-border">Safer Schools</div>
                    </div>
                  </div>
                </div>
                <div className="services-card-info-box items-start box-border gap-x-[50px] flex flex-col flex-nowrap h-[100%] justify-start gap-y-[50px] max-[479px]:gap-x-[30px] max-[479px]:gap-y-[30px]">
                  <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">Chatstat helps school staff spot wellbeing shifts early, strengthening student support and safety.</p>
                  <div className="button-wrap-box box-border mt-[auto]">
                    <PrimaryV2Button label={"For Schools"} className={"primary-v2-btn w-inline-block group/btn pt-[17px] pr-[76px] pb-[17px] pl-[30px] rounded-[38.29px] [border:1px_solid_#66ce74] overflow-clip items-center bg-white box-border text-dark-green flex text-[20px] font-[400] justify-start max-w-[100%] relative no-underline [transition:background-color_.3s_ease] hover:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor]"} textClassName={"btn-text box-border relative z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box m-[4px] p-[10px] top-[-2%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-green box-border flex h-[48px] justify-center absolute [outline:2px_solid_transparent] [transition:background-color_.3s_ease,outline-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:[outline-color:white]"} fillClassName={"primary-btn-color v2 inset-[0%] bg-light-green box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="f22b8b21-d68e-6a19-19c0-49afd1ae1fad" href="#/solutions/schools" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="smarter-monitoring-section box-border block pb-[75px] pt-[134px] max-[767px]:pt-[60px] max-[479px]:pb-[67px] max-[479px]:pt-[67px]">
        <div className="w-layout-blockcontainer main-container gap-87px w-container overflow-visible box-border block ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="smarter-monitoring-wrapper box-border gap-x-[54px] flex flex-col flex-nowrap gap-y-[54px] max-[479px]:gap-x-[40px] max-[479px]:gap-y-[40px]">
            <div className="top-heading-box-wrapper items-center box-border flex justify-center text-center">
              <h2 className="heading-h2 green box-border text-dark-green text-[42px] font-[700] leading-[45px] mb-[14px] mt-[0] max-[767px]:text-[32px] max-[479px]:text-[24px] max-[479px]:leading-[1.4] max-[479px]:mb-[0]">Smarter Monitoring, Intuitive Features</h2>
            </div>
            <div className="smarter-card-box-wrapper box-border gap-x-[14px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] gap-y-[14px] max-[991px]:gap-x-[20px] max-[991px]:grid-cols-[1fr_1fr] max-[991px]:gap-y-[20px] max-[767px]:grid-cols-[1fr] max-[479px]:gap-x-[12px] max-[479px]:gap-y-[12px]">
              <div className="smarter-card-box group/card py-[24px] px-[20px] rounded-[30px_130px_30px_30px] [border:3px_solid_#66ce74] overflow-clip items-start box-border gap-x-[41px] flex flex-col flex-nowrap justify-start relative gap-y-[41px] [transition:transform_.5s_ease] max-[479px]:gap-x-[20px] max-[479px]:h-[auto] max-[479px]:gap-y-[20px] hover:[transform:scale(1.03)]" data-w-id="c11be578-e36a-80d8-5a11-63363c159866">
                <div className="icon-box py-[14px] px-[12px] rounded-[50%] flex-none bg-brand-green box-border h-[65px] relative [transition:filter_.5s_ease] w-[65px] z-[10] group-hover/card:[filter:contrast(200%)]">
                  <img alt="user icon" className="icon-image [border:0px_none_currentcolor] box-border inline-block h-[37px] max-w-[100%] align-middle w-[39.97px]" loading="lazy" src="assets/69e5b9385c1d96ac846148e6-group-1-.svg" />
                </div>
                <div className="card-info-box-wrapper box-border gap-x-[12px] flex flex-col flex-nowrap relative gap-y-[12px] z-[10]">
                  <div className="text-box box-border max-w-[270px] max-[767px]:max-w-[100%] max-[479px]:max-w-[180px]">
                    <h2 className="card-name box-border text-dark-green text-[42px] font-[700] leading-[42px] mb-[0] mt-[0] [transition:color_.5s_ease] max-[767px]:text-[32px] max-[479px]:text-[30px] max-[479px]:leading-[1.2] group-hover/card:text-white">Transparent <span className="green-text box-border text-brand-green [transition:color_.5s_ease] group-hover/card:text-light-green">Monitoring</span></h2>
                  </div>
                  <div className="smarter-description-box box-border max-w-[184px] w-[100%] max-[479px]:max-w-[none]">
                    <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] [transition:color_.5s_ease] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5] group-hover/card:text-white">No apps required on their phone.</p>
                  </div>
                </div>
                <div className="bakground-color top-[auto] right-[auto] bottom-[0%] left-[0%] rounded-[20px_120px_20px_20px] overflow-clip bg-logo-green box-border h-[0%] absolute [transition:width_.5s_ease,height_.5s_ease] w-[0%] z-[2] group-hover/card:[width:100%] group-hover/card:[height:100%]"></div>
              </div>
              <div className="smarter-card-box _2 group/card py-[24px] px-[20px] rounded-[30px_130px_30px_30px] [border:3px_solid_#66ce74] overflow-clip items-start box-border gap-x-[41px] flex flex-col flex-nowrap justify-start relative gap-y-[41px] [transition:transform_.5s_ease] max-[479px]:gap-x-[20px] max-[479px]:h-[auto] max-[479px]:justify-center max-[479px]:gap-y-[20px] hover:[transform:scale(1.03)]" data-anim="slideInBottom" data-anim-delay="200" data-anim-media="main" data-anim-offset="10">
                <div className="icon-box py-[14px] px-[12px] rounded-[50%] flex-none bg-brand-green box-border h-[65px] relative [transition:filter_.5s_ease] w-[65px] z-[10] group-hover/card:[filter:contrast(200%)]">
                  <img alt="user icon" className="icon-image [border:0px_none_currentcolor] box-border inline-block h-[37px] max-w-[100%] align-middle w-[39.97px]" loading="lazy" src="assets/69e5ba9a0ad02f44c0f3a881-group-2-.svg" />
                </div>
                <div className="card-info-box-wrapper box-border gap-x-[12px] flex flex-col flex-nowrap relative gap-y-[12px] z-[10]">
                  <div className="text-box box-border max-w-[270px] max-[767px]:max-w-[100%] max-[479px]:max-w-[180px]">
                    <h2 className="card-name box-border text-dark-green text-[42px] font-[700] leading-[42px] mb-[0] mt-[0] [transition:color_.5s_ease] max-[767px]:text-[32px] max-[479px]:text-[30px] max-[479px]:leading-[1.2] group-hover/card:text-white">AI-Driven <span className="green-text box-border text-brand-green [transition:color_.5s_ease] group-hover/card:text-light-green">Alerts</span></h2>
                  </div>
                  <div className="smarter-description-box box-border max-w-[184px] w-[100%] max-[479px]:max-w-[none]">
                    <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] [transition:color_.5s_ease] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5] group-hover/card:text-white">Timely updates keep you informed.</p>
                  </div>
                </div>
                <div className="bakground-color top-[auto] right-[auto] bottom-[0%] left-[0%] rounded-[20px_120px_20px_20px] overflow-clip bg-logo-green box-border h-[0%] absolute [transition:width_.5s_ease,height_.5s_ease] w-[0%] z-[2] group-hover/card:[width:100%] group-hover/card:[height:100%]"></div>
              </div>
              <div className="smarter-card-box _3 group/card py-[24px] px-[20px] rounded-[30px_130px_30px_30px] [border:3px_solid_#66ce74] overflow-clip items-start box-border gap-x-[41px] flex flex-col flex-nowrap justify-start relative gap-y-[41px] [transition:transform_.5s_ease] max-[479px]:gap-x-[20px] max-[479px]:h-[auto] max-[479px]:gap-y-[20px] hover:[transform:scale(1.03)]" data-anim="slideInBottom" data-anim-delay="300" data-anim-media="all" data-anim-offset="10" data-reveal="1" data-w-id="844c3b4f-ae76-0771-4910-4d441da77894">
                <div className="icon-box py-[14px] px-[12px] rounded-[50%] flex-none bg-brand-green box-border h-[65px] relative [transition:filter_.5s_ease] w-[65px] z-[10] group-hover/card:[filter:contrast(200%)]">
                  <img alt="user icon" className="icon-image [border:0px_none_currentcolor] box-border inline-block h-[37px] max-w-[100%] align-middle w-[39.97px]" loading="lazy" src="assets/69e5ba9bc07331e58a777906-group-3-.svg" />
                </div>
                <div className="card-info-box-wrapper box-border gap-x-[12px] flex flex-col flex-nowrap relative gap-y-[12px] z-[10]">
                  <div className="text-box box-border max-w-[270px] max-[767px]:max-w-[100%] max-[479px]:max-w-[180px]">
                    <h2 className="card-name box-border text-dark-green text-[42px] font-[700] leading-[42px] mb-[0] mt-[0] [transition:color_.5s_ease] max-[767px]:text-[32px] max-[479px]:text-[30px] max-[479px]:leading-[1.2] group-hover/card:text-white">Customized <span className="green-text box-border text-brand-green [transition:color_.5s_ease] group-hover/card:text-light-green">Insights</span></h2>
                  </div>
                  <div className="smarter-description-box box-border max-w-[184px] w-[100%] max-[479px]:max-w-[none]">
                    <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] [transition:color_.5s_ease] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5] group-hover/card:text-white">Tailored to what matters to you.</p>
                  </div>
                </div>
                <div className="bakground-color top-[auto] right-[auto] bottom-[0%] left-[0%] rounded-[20px_120px_20px_20px] overflow-clip bg-logo-green box-border h-[0%] absolute [transition:width_.5s_ease,height_.5s_ease] w-[0%] z-[2] group-hover/card:[width:100%] group-hover/card:[height:100%]"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="their-digital-world-section box-border block">
        <div className="w-layout-blockcontainer main-container gap-87px w-container overflow-visible box-border block ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="their-digital-world-wrapper box-border gap-x-[14px] grid auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] gap-y-[11px] max-[991px]:grid-cols-[1fr]">
            <div className="their-digital-world-info-box left box-border gap-x-[50px] flex flex-col flex-nowrap pt-[90px] gap-y-[50px] max-[479px]:gap-x-[30px] max-[479px]:pt-[0] max-[479px]:gap-y-[30px] min-[1440px]:pt-[100px]">
              <div className="heading-info-box box-border pl-[60px] pr-[60px] max-[767px]:pl-[0] max-[767px]:pr-[0]">
                <h2 className="heading-h2 _52px box-border text-dark-green text-[52px] font-[700] leading-[62px] mb-[0] mt-[0] max-[991px]:text-[42px] max-[767px]:text-[36px] max-[767px]:leading-[46px] max-[479px]:tracking-[-.5px] max-[479px]:leading-[1.3] max-[479px]:text-center">Their digital world, <span className="green-text box-border text-brand-green">your peace of mind.</span></h2>
              </div>
              <div className="their-info-box-wrap desktop py-[50px] px-[30px] rounded-[30px] bg-light-green box-border gap-x-[30px] flex flex-col flex-nowrap gap-y-[30px] max-[479px]:pt-[20px] max-[479px]:pr-[20px] max-[479px]:pb-[30px] max-[479px]:pl-[20px] max-[479px]:hidden" data-anim="growIn" data-anim-delay="100" data-anim-media="main" data-anim-offset="10">
                <div className="top-card-box-wrap p-[15px] rounded-[20px] overflow-clip bg-white box-border">
                  <img alt="their digital" className="digital-image [border:0px_none_currentcolor] box-border inline-block max-w-[100%] [transform:scale(1.03)] align-middle w-[100%]" loading="lazy" src="assets/69e5c3089b465bb0c672ca19-detection-image-1-.webp" />
                </div>
                <div className="digital-info-box-wrap box-border gap-x-[30px] flex flex-col flex-nowrap pl-[40px] gap-y-[30px] max-[767px]:pl-[10px] max-[479px]:pl-[20px] max-[479px]:pr-[20px]">
                  <div className="top-info-main-box box-border gap-x-[20px] flex flex-col flex-nowrap gap-y-[20px]">
                    <h2 className="content-heading _42px box-border text-dark-green text-[42px] font-[700] leading-[52px] mb-[0] mt-[0] max-[767px]:text-[28px] max-[767px]:leading-[38px]">Detection.</h2>
                    <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">Chatstat spots early signs of distress, flagging risks like self-harm, drugs, or mood shifts to support timely, caring action.</p>
                  </div>
                  <div className="card-bottom-box-wrap items-start box-border gap-x-[8.16px] flex flex-col flex-nowrap justify-start gap-y-[8.16px]">
                    <div className="label-box-servcies py-[8px] px-[20px] rounded-[38.29px] bg-bright-yellow box-border text-dark-green text-[16px] font-[700] max-[479px]:text-[12px] max-[479px]:leading-[1.1] max-[479px]:pl-[12px] max-[479px]:pr-[12px]">
                      <div className="box-border">Real-Time Privacy & Risk Alerts</div>
                    </div>
                    <div className="label-box-servcies py-[8px] px-[20px] rounded-[38.29px] bg-bright-yellow box-border text-dark-green text-[16px] font-[700] max-[479px]:text-[12px] max-[479px]:leading-[1.1] max-[479px]:pl-[12px] max-[479px]:pr-[12px]">
                      <div className="box-border">Public post monitoring</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="heading-info-box hide-for-mobile box-border pl-[60px] pr-[60px] max-[991px]:hidden max-[767px]:pl-[0] max-[767px]:pr-[0]">
                <h2 className="heading-h2 _52px box-border text-dark-green text-[52px] font-[700] leading-[62px] mb-[0] mt-[0] max-[991px]:text-[42px] max-[767px]:text-[36px] max-[767px]:leading-[46px] max-[479px]:tracking-[-.5px] max-[479px]:leading-[1.3] max-[479px]:text-center">Don't restrict. Protect <span className="green-text box-border text-brand-green">relationships.</span></h2>
              </div>
            </div>
            <div className="their-digital-world-info-box gap box-border gap-x-[11px] flex flex-col flex-nowrap gap-y-[11px]">
              <div className="their-info-box-wrap py-[50px] px-[30px] rounded-[30px] bg-light-green box-border gap-x-[30px] flex flex-col flex-nowrap gap-y-[30px] max-[479px]:pt-[20px] max-[479px]:pr-[20px] max-[479px]:pb-[30px] max-[479px]:pl-[20px]" data-anim="growIn" data-anim-delay="100" data-anim-media="main" data-anim-offset="10">
                <div className="top-card-box-wrap p-[15px] rounded-[20px] overflow-clip bg-white box-border">
                  <img alt="their digital" className="digital-image [border:0px_none_currentcolor] box-border inline-block max-w-[100%] [transform:scale(1.03)] align-middle w-[100%]" loading="lazy" src="assets/69e5c30b28d477e74298aa5a-understanding-image-1-.webp" />
                </div>
                <div className="digital-info-box-wrap box-border gap-x-[30px] flex flex-col flex-nowrap pl-[40px] gap-y-[30px] max-[767px]:pl-[10px] max-[479px]:pl-[20px] max-[479px]:pr-[20px]">
                  <div className="top-info-main-box box-border gap-x-[20px] flex flex-col flex-nowrap gap-y-[20px]">
                    <h2 className="content-heading _42px box-border text-dark-green text-[42px] font-[700] leading-[52px] mb-[0] mt-[0] max-[767px]:text-[28px] max-[767px]:leading-[38px]">Understanding.</h2>
                    <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">Stay informed with a daily dashboard of flagged posts, mood trends, and privacy changes.</p>
                  </div>
                  <div className="card-bottom-box-wrap items-start box-border gap-x-[8.16px] flex flex-col flex-nowrap justify-start gap-y-[8.16px]">
                    <div className="label-box-servcies py-[8px] px-[20px] rounded-[38.29px] bg-bright-yellow box-border text-dark-green text-[16px] font-[700] max-[479px]:text-[12px] max-[479px]:leading-[1.1] max-[479px]:pl-[12px] max-[479px]:pr-[12px]">
                      <div className="box-border">Personalized Dashboards & Reports</div>
                    </div>
                    <div className="label-box-servcies py-[8px] px-[20px] rounded-[38.29px] bg-bright-yellow box-border text-dark-green text-[16px] font-[700] max-[479px]:text-[12px] max-[479px]:leading-[1.1] max-[479px]:pl-[12px] max-[479px]:pr-[12px]">
                      <div className="box-border">AI-Powered Activity Monitoring</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="their-info-box-wrap mobile py-[50px] px-[30px] rounded-[30px] bg-light-green box-border gap-x-[30px] hidden flex-col flex-nowrap gap-y-[30px] max-[479px]:pt-[20px] max-[479px]:pr-[20px] max-[479px]:pb-[30px] max-[479px]:pl-[20px] max-[479px]:flex" data-anim="growIn" data-anim-delay="100" data-anim-media="main" data-anim-offset="10">
                <div className="top-card-box-wrap p-[15px] rounded-[20px] overflow-clip bg-white box-border">
                  <img alt="their digital" className="digital-image [border:0px_none_currentcolor] box-border inline-block max-w-[100%] [transform:scale(1.03)] align-middle w-[100%]" loading="lazy" src="assets/69e5c3089b465bb0c672ca19-detection-image-1-.webp" />
                </div>
              </div>
              <div className="their-info-box-wrap py-[50px] px-[30px] rounded-[30px] bg-light-green box-border gap-x-[30px] flex flex-col flex-nowrap gap-y-[30px] max-[479px]:pt-[20px] max-[479px]:pr-[20px] max-[479px]:pb-[30px] max-[479px]:pl-[20px]" data-anim="growIn" data-anim-delay="100" data-anim-media="main" data-anim-offset="10">
                <div className="top-card-box-wrap p-[15px] rounded-[20px] overflow-clip bg-white box-border">
                  <img alt="their digital" className="digital-image [border:0px_none_currentcolor] box-border inline-block max-w-[100%] [transform:scale(1.03)] align-middle w-[100%]" loading="lazy" src="assets/69e5c30ad9fb5deb8a5d5442-support-image-1-.webp" />
                </div>
                <div className="digital-info-box-wrap box-border gap-x-[30px] flex flex-col flex-nowrap pl-[40px] gap-y-[30px] max-[767px]:pl-[10px] max-[479px]:pl-[20px] max-[479px]:pr-[20px]">
                  <div className="top-info-main-box box-border gap-x-[20px] flex flex-col flex-nowrap gap-y-[20px]">
                    <h2 className="content-heading _42px box-border text-dark-green text-[42px] font-[700] leading-[52px] mb-[0] mt-[0] max-[767px]:text-[28px] max-[767px]:leading-[38px]">Support.</h2>
                    <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">Every alert includes guidance on what to say and how to say it, helping you start supportive conversations.</p>
                  </div>
                  <div className="card-bottom-box-wrap items-start box-border gap-x-[8.16px] flex flex-col flex-nowrap justify-start gap-y-[8.16px]">
                    <div className="label-box-servcies py-[8px] px-[20px] rounded-[38.29px] bg-bright-yellow box-border text-dark-green text-[16px] font-[700] max-[479px]:text-[12px] max-[479px]:leading-[1.1] max-[479px]:pl-[12px] max-[479px]:pr-[12px]">
                      <div className="box-border">Personalized advice and guidance</div>
                    </div>
                    <div className="label-box-servcies py-[8px] px-[20px] rounded-[38.29px] bg-bright-yellow box-border text-dark-green text-[16px] font-[700] max-[479px]:text-[12px] max-[479px]:leading-[1.1] max-[479px]:pl-[12px] max-[479px]:pr-[12px]">
                      <div className="box-border">Covers major public platforms</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="proven-results-section box-border block pb-[0] pt-[162px] max-[479px]:pt-[50px]">
        <div className="w-layout-blockcontainer main-container w-container box-border block ml-[auto] mr-[auto] max-w-[1314px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[479px]:pl-[20px] max-[479px]:pr-[20px] min-[1440px]:max-w-[1312px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="proven-results-wraper box-border gap-x-[51px] flex flex-col flex-nowrap gap-y-[51px]">
            <div className="top-heading-box-wrapper items-center box-border flex justify-center text-center">
              <h2 className="heading-h2 green box-border text-dark-green text-[42px] font-[700] leading-[45px] mb-[14px] mt-[0] max-[767px]:text-[32px] max-[479px]:text-[24px] max-[479px]:leading-[1.4] max-[479px]:mb-[0]">Proven Results</h2>
            </div>
            <div className={"result-box-wrap overflow-clip items-center box-border gap-x-[16px] hidden flex-row flex-nowrap auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto_auto] justify-between gap-y-[16px] w-[100%]"}>
              {TESTIMONIALS.map((t) => (
                <TestimonialCard key={t.name} {...t} />
              ))}
            </div>
            <div className="swrper_component box-border mb-[80px] pb-[60px] relative max-[991px]:mb-[70px] max-[479px]:mb-[40px]">
              <div className="slider_slider-wrapper p-[2px] overflow-hidden box-border relative">
                <div className="swiper-container box-border max-[479px]:pl-[0] max-[479px]:pr-[0] max-[479px]:w-[100%]">
                  <div className={"swiper-wrapper items-stretch box-border flex flex-row flex-nowrap justify-start"}>
                    {TESTIMONIALS.map((t) => (
                      <div key={t.name} className={"swiper-slide p-[0] flex-none box-border h-[100%] w-[100%]"}>
                        <TestimonialCard {...t} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="swiper-pagination top-[auto] right-[0%] bottom-[0] left-[0%] items-center box-border flex h-[30px] justify-center ml-[auto] mr-[auto] mt-[0] absolute w-[100%] z-[10]"></div>
            </div>
          </div>
        </div>
      </section>
      <section className="check-your-online-section box-border block pb-[0] pt-[100px] max-[479px]:pt-[50px]">
        <div className="w-layout-blockcontainer main-container gap-87px w-container overflow-visible box-border block ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="check-your-online-wrapper pt-[59px] pr-[48px] pb-[46px] pl-[66px] rounded-[60px] bg-light-blue box-border gap-x-[28px] grid auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] gap-y-[28px] max-[991px]:grid-cols-[1fr] max-[991px]:pl-[40px] max-[991px]:pr-[30px] max-[767px]:pl-[25px] max-[767px]:pr-[25px] max-[479px]:pb-[24px] max-[479px]:pl-[24px] max-[479px]:pr-[24px]">
            <div className="check-left-info-box box-border gap-x-[20px] flex-col flex-nowrap gap-y-[20px]">
              <h2 className="heading-h2 dark-b box-border text-dark-blue text-[42px] font-[700] leading-[42px] mb-[14px] mt-[0] max-[767px]:text-[32px] max-[479px]:text-[24px] max-[479px]:leading-[1.2]">Check your online {'\u2028'}<br className="box-border" />‍<span className="span-blue box-border text-brand-blue">wellbeing in seconds.</span></h2>
              <div className="paragraph-box-wrap box-border w-[87%] max-[479px]:w-[auto]">
                <p className="pargraph-text dark-b box-border text-dark-blue text-[20px] font-[400] leading-[1.3] mb-[20px] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="all" data-anim-offset="10" data-reveal="1" data-w-id="d7280b17-7e6a-8346-1528-3e9bf8145d54">Discover how your social media habits shape your digital wellbeing with our free, easy-to-use health check.</p>
              </div>
              <div className="bitton-holder box-border" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="main" data-anim-offset="10">
                <SecondaryButton label={"Free social health check"} className={"secondary-btn---default w-inline-block group/btn pt-[7.5px] pr-[84px] pb-[7.5px] pl-[40px] rounded-[38.29px] [border:1px_solid_#2d96ff] overflow-clip flex-none items-center bg-white box-border text-dark-green flex text-[16px] justify-start max-w-[230px] min-h-[57px] relative text-center no-underline [transition:color_.3s_ease] hover:[outline:0px_none_currentcolor] hover:text-white active:[outline:0px_none_currentcolor]"} textClassName={"btn-text box-border relative z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box seondary m-[4px] p-[10px] top-[-2%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-blue box-border flex h-[48px] justify-center absolute [transition:background-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:bg-white"} fillClassName={"primary-btn-color secondary inset-[0%] bg-brand-blue box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="f96a60cc-1514-afb2-9b57-e78b7b1c0df9" href="https://health-check.chatstat.com/" target="_blank" />
              </div>
            </div>
            <div className="check-right-info-box pt-[40px] pr-[38px] pb-[30px] pl-[38px] rounded-[30px] bg-white box-border gap-x-[22px] flex flex-col flex-nowrap gap-y-[22px] max-[991px]:pl-[20px] max-[991px]:pr-[20px]" data-anim="growIn" data-anim-delay="0" data-anim-media="main" data-anim-offset="0" data-w-id="c58250c4-479c-b460-be3f-75cf515ddbd7">
              <div className="check-top-info-box items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] justify-between gap-y-[16px] max-[767px]:grid-cols-[1fr]">
                <div className="heading-info-box-wrap box-border">
                  <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">Get Your Social Health Score:</p>
                </div>
                <div className="right-second-info-box box-border">
                  <div className="right-main-box-wrap items-center box-border flex justify-between pr-[20px] max-[991px]:gap-x-[40px] max-[991px]:justify-center max-[991px]:gap-y-[40px] max-[767px]:gap-x-[58px] max-[767px]:gap-y-[58px] max-[479px]:gap-x-[30px] max-[479px]:mt-[10px] max-[479px]:pr-[0] max-[479px]:gap-y-[30px]">
                    <div className="counter-info-box items-center box-border flex flex-col flex-nowrap justify-center text-center">
                      <div className="fs-numbercount_number box-border text-dark-blue font-display text-[66px] font-[700] leading-[1]" fs-cnumbercount-element="number" fs-cnumbercount-instance="fs-numbercount">95</div>
                      <div className="counter-text box-border text-[16px] leading-[26px]">out of 100</div>
                    </div>
                    <div className="counter-exemplary-box items-center box-border flex flex-col flex-nowrap justify-center">
                      <div className="a-letter-text box-border text-brand-green font-display text-[66px] font-[700] leading-[1]">A</div>
                      <div className="counter-text box-border text-[16px] leading-[26px]">Grade</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="divier-line-box bg-dark-green box-border h-[1px] w-[100%]"></div>
              <div className="bottom-item-box items-start box-border gap-x-[40px] flex justify-between gap-y-[40px] text-center max-[767px]:gap-x-[19px] max-[767px]:flex-col max-[767px]:flex-nowrap max-[767px]:gap-y-[19px]">
                <div className="info-box-wrap-check box-border w-[100%]">
                  <p className="pargraph-text _16px box-border text-dark-green text-[16px] font-[400] leading-[1.3] mb-[0] mt-[0]">Recognizes{'\u2028'}strengths/<br className="box-border" />weaknesses</p>
                </div>
                <div className="info-box-wrap-check box-border w-[100%]">
                  <p className="pargraph-text _16px box-border text-dark-green text-[16px] font-[400] leading-[1.3] mb-[0] mt-[0]">Analyzes{'\u2028'}<br className="box-border" />Any Potential{'\u2028'}Risks</p>
                </div>
                <div className="info-box-wrap-check box-border w-[100%]">
                  <p className="pargraph-text _16px box-border text-dark-green text-[16px] font-[400] leading-[1.3] mb-[0] mt-[0]">Takes less{'\u2028'}than 30 seconds</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="integrate-real-section box-border block pb-[200px] pt-[102px] max-[479px]:pb-[150px] max-[479px]:pt-[50px]">
        <div className="w-layout-blockcontainer main-container gap-87px w-container overflow-visible box-border block ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="integrate-real-wrapper hide py-[47px] px-[64px] rounded-[60px] bg-light-green box-border gap-x-[37px] hidden flex-col flex-nowrap gap-y-[37px] max-[767px]:pl-[25px] max-[767px]:pr-[25px] max-[479px]:gap-x-[30px] max-[479px]:gap-y-[30px]">
            <div className="top-heading-info-box box-border gap-x-[34px] flex flex-col flex-nowrap gap-y-[34px]">
              <h2 className="heading-h2 dark-g box-border text-dark-green text-[42px] font-[700] leading-[52px] mb-[0] mt-[0] max-[767px]:text-[32px] max-[767px]:leading-[42px] max-[479px]:text-[24px] max-[479px]:leading-[1.4]">Integrate real-time safety intelligence into your platform.</h2>
              <div className="info-text-box-wrap box-border gap-x-[24px] flex flex-col flex-nowrap gap-y-[24px]">
                <p className="pargraph-text slide-in box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="all" data-anim-offset="10">
                  <strong className="box-border font-[700]">Detect risk signals across public social media and digital communication environments, and deliver actionable intelligence where your teams already work.</strong>
                </p>
                <p className="pargraph-text slide-in box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="all" data-anim-offset="10">Whether you're a workplace safety provider, education platform, or wellbeing solution, Chatstat gives you the ability to surface early warning signals and translate them into meaningful action.</p>
                <p className="pargraph-text slide-in box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="all" data-anim-offset="10">Our API and integration layer connects to public social media and relevant digital communication environments, delivering risk detection, alerts, and insights directly into your existing workflows, so your platform responds to harm before it escalates.</p>
              </div>
            </div>
            <div className="card-details-info-box-wrap box-border">
              <div className="integrate-card-box-wrap box-border gap-x-[20px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr_1fr] grid-rows-[auto] gap-y-[20px] max-[991px]:grid-cols-[1fr_1fr] max-[767px]:hidden max-[479px]:grid-cols-[1fr]">
                <div className="integrate-card items-center box-border gap-x-[19.88px] flex flex-col flex-nowrap justify-start gap-y-[19.88px] text-center" data-anim="growIn" data-anim-delay="100" data-anim-media="all" data-anim-offset="10">
                  <div className="top-image-box rounded-[50%] items-center bg-brand-green box-border flex h-[100px] justify-center w-[100px]">
                    <img alt="icon image" className="integrated-image [border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle" loading="lazy" src="assets/69e6dd69c5bbcc7b0be6ac43-group-4-.svg" />
                  </div>
                  <div className="integrated-card-info-box box-border gap-x-[20px] flex flex-col flex-nowrap gap-y-[20px]">
                    <p className="pargraph-text _16px box-border text-dark-green text-[16px] font-[400] leading-[1.3] mb-[0] mt-[0]">
                      <strong className="box-border font-[700]">Early Risk Detection</strong>
                    </p>
                    <p className="pargraph-text _16px box-border text-dark-green text-[16px] font-[400] leading-[1.3] mb-[0] mt-[0]">Identify emerging risks such as cyberbullying, self-harm signals, and harmful behaviors across public social content and internal communications before they escalate.</p>
                  </div>
                </div>
                <div className="integrate-card items-center box-border gap-x-[19.88px] flex flex-col flex-nowrap justify-start gap-y-[19.88px] text-center" data-anim="growIn" data-anim-delay="100" data-anim-media="all" data-anim-offset="10">
                  <div className="top-image-box rounded-[50%] items-center bg-brand-green box-border flex h-[100px] justify-center w-[100px]">
                    <img alt="icon image" className="integrated-image [border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle" loading="lazy" src="assets/69e6dd6b9f54faa2a9d2d600-group-5-.svg" />
                  </div>
                  <div className="integrated-card-info-box box-border gap-x-[20px] flex flex-col flex-nowrap gap-y-[20px]">
                    <p className="pargraph-text _16px box-border text-dark-green text-[16px] font-[400] leading-[1.3] mb-[0] mt-[0]">
                      <strong className="box-border font-[700]">Seamless Integration:</strong>
                    </p>
                    <p className="pargraph-text _16px box-border text-dark-green text-[16px] font-[400] leading-[1.3] mb-[0] mt-[0]">Connect Chatstat to your platform via API, with flexible configuration across social media and workplace communication channels.</p>
                  </div>
                </div>
                <div className="integrate-card items-center box-border gap-x-[19.88px] flex flex-col flex-nowrap justify-start gap-y-[19.88px] text-center" data-anim="growIn" data-anim-delay="100" data-anim-media="all" data-anim-offset="10">
                  <div className="top-image-box rounded-[50%] items-center bg-brand-green box-border flex h-[100px] justify-center w-[100px]">
                    <img alt="icon image" className="integrated-image [border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle" loading="lazy" src="assets/69e6dd71ad7209b2dc74522c-group-6-.svg" />
                  </div>
                  <div className="integrated-card-info-box box-border gap-x-[20px] flex flex-col flex-nowrap gap-y-[20px]">
                    <p className="pargraph-text _16px box-border text-dark-green text-[16px] font-[400] leading-[1.3] mb-[0] mt-[0]">
                      <strong className="box-border font-[700]">Actionable Insights</strong>
                    </p>
                    <p className="pargraph-text _16px box-border text-dark-green text-[16px] font-[400] leading-[1.3] mb-[0] mt-[0]">Surface structured alerts, risk summaries, and response guidance, built for practitioners, not just data teams.</p>
                  </div>
                </div>
                <div className="integrate-card items-center box-border gap-x-[19.88px] flex flex-col flex-nowrap justify-start gap-y-[19.88px] text-center" data-anim="growIn" data-anim-delay="100" data-anim-media="all" data-anim-offset="10">
                  <div className="top-image-box rounded-[50%] items-center bg-brand-green box-border flex h-[100px] justify-center w-[100px]">
                    <img alt="icon image" className="integrated-image [border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle" loading="lazy" src="assets/69e6dd74e3673c61e24615ed-group-7-.svg" />
                  </div>
                  <div className="integrated-card-info-box box-border gap-x-[20px] flex flex-col flex-nowrap gap-y-[20px]">
                    <p className="pargraph-text _16px box-border text-dark-green text-[16px] font-[400] leading-[1.3] mb-[0] mt-[0]">
                      <strong className="box-border font-[700]">Privacy-First Design</strong>
                    </p>
                    <p className="pargraph-text _16px box-border text-dark-green text-[16px] font-[400] leading-[1.3] mb-[0] mt-[0]">Built on public social data and employer-authorized workplace channels, ensuring ethical oversight and alignment with global privacy standards.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="cta-button-box-wra box-border flex max-[767px]:items-center max-[767px]:justify-center max-[767px]:text-center" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="all" data-anim-offset="10" data-reveal="1" data-w-id="c799cb56-01c5-33bc-7170-7ad667554f65">
              <PrimaryButton label={"Talk to us"} className={"primary-btn---default _01 w-inline-block group/btn pt-[17px] pr-[96px] pb-[17px] pl-[30px] rounded-[38.29px] [border:1px_solid_#66ce74] overflow-clip items-center bg-white box-border text-[rgb(43,64,48)] flex text-[20px] justify-start max-w-[100%] min-h-[57px] relative no-underline [transition:color_.3s_ease] hover:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor]"} textClassName={"btn-text box-border relative z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box m-[4px] p-[10px] top-[-2%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-[rgb(102,206,116)] box-border flex h-[48px] justify-center absolute [transition:background-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:bg-white"} fillClassName={"primary-btn-color inset-[0%] bg-brand-green box-border absolute [transition:width_.3s_ease] w-[0%] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] [-moz-transform:translate3d(0,_0,_0)_scale3d(1,_1,_1)_rotateX(0)_rotateY(0)_rotateZ(0deg)_skew(0,_0)] [-ms-transform:translate3d(0,_0,_0)_scale3d(1,_1,_1)_rotateX(0)_rotateY(0)_rotateZ(0deg)_skew(0,_0)] [-webkit-transform:translate3d(0,_0,_0)_scale3d(1,_1,_1)_rotateX(0)_rotateY(0)_rotateZ(0deg)_skew(0,_0)] box-border inline-block h-[25px] max-w-[100%] object-contain [transform:translate3d(0,_0,_0)_scale3d(1,_1,_1)_rotateX(0)_rotateY(0)_rotateZ(0deg)_skew(0,_0)] [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="48593e91-585d-053b-725f-fe9f8cea2692" href="#/solutions/integrators-and-platform-partners" />
            </div>
          </div>
          <div className="check-your-online-wrapper cta home pt-[30px] pr-[38px] pb-[30px] pl-[66px] rounded-[60px] bg-light-green box-border gap-x-[60px] grid auto-cols-[1fr] grid-cols-[1fr_.85fr] grid-rows-[auto] gap-y-[60px] max-[991px]:grid-cols-[1fr] max-[991px]:pl-[40px] max-[767px]:block max-[767px]:pl-[25px] max-[479px]:py-[40px] max-[479px]:px-[24px] max-[479px]:gap-x-[40px] max-[479px]:flex max-[479px]:flex-col max-[479px]:flex-nowrap max-[479px]:gap-y-[40px]">
            <div className="check-left-info-box box-border gap-x-[20px] flex-col flex-nowrap gap-y-[20px]">
              <div className="gap-10 box-border mb-[14px]">
                <h2 className="heading-h2 box-border text-dark-green text-[42px] font-[700] leading-[52px] mb-[0] mt-[0] max-[767px]:text-[32px] max-[767px]:leading-[42px] max-[479px]:text-[24px] max-[479px]:leading-[30px]">Chatstat integrators{'\u2028'}<br className="box-border" />‍<span className="green-text box-border text-brand-green">& platform partners.</span></h2>
              </div>
              <div className="paragraph-box-wrap gap box-border gap-x-[20px] flex flex-col flex-nowrap mb-[30px] gap-y-[20px] w-[auto]">
                <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="all" data-anim-offset="10" data-reveal="1" data-w-id="54544d83-1bf7-b878-b887-3d81fb6fd400">Build safety into your platform with Chatstat's API.</p>
                <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="all" data-anim-offset="10" data-reveal="1" data-w-id="8768acc4-7621-7fab-c5af-b207912e1451">Get real-time risk detection and alerts without the heavy lifting of building monitoring tools yourself.</p>
              </div>
              <div className="bitton-holder left items-center box-border flex justify-start" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="main" data-anim-offset="10">
                <PrimaryButton label={"Talk to us"} className={"primary-btn---default _01 w-inline-block group/btn pt-[17px] pr-[96px] pb-[17px] pl-[30px] rounded-[38.29px] [border:1px_solid_#66ce74] overflow-clip items-center bg-white box-border text-[rgb(43,64,48)] flex text-[20px] justify-start max-w-[100%] min-h-[57px] relative no-underline [transition:color_.3s_ease] hover:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor]"} textClassName={"btn-text box-border relative z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box m-[4px] p-[10px] top-[-2%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-[rgb(102,206,116)] box-border flex h-[48px] justify-center absolute [transition:background-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:bg-white"} fillClassName={"primary-btn-color inset-[0%] bg-brand-green box-border absolute [transition:width_.3s_ease] w-[0%] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] [-moz-transform:translate3d(0,_0,_0)_scale3d(1,_1,_1)_rotateX(0)_rotateY(0)_rotateZ(0deg)_skew(0,_0)] [-ms-transform:translate3d(0,_0,_0)_scale3d(1,_1,_1)_rotateX(0)_rotateY(0)_rotateZ(0deg)_skew(0,_0)] [-webkit-transform:translate3d(0,_0,_0)_scale3d(1,_1,_1)_rotateX(0)_rotateY(0)_rotateZ(0deg)_skew(0,_0)] box-border inline-block h-[25px] max-w-[100%] object-contain [transform:translate3d(0,_0,_0)_scale3d(1,_1,_1)_rotateX(0)_rotateY(0)_rotateZ(0deg)_skew(0,_0)] [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="bf709be9-21f2-f067-0eec-14e40c05c270" href="#/solutions/integrators-and-platform-partners" />
              </div>
            </div>
            <div className="partner-flex box-border gap-x-[20px] flex flex-col flex-nowrap justify-around gap-y-[20px]">
              <div className="prtner-item items-center box-border gap-x-[20px] flex justify-start gap-y-[20px]" data-anim="slideInBottom" data-anim-delay="0" data-anim-media="all" data-anim-offset="10">
                <div className="icon-box light p-[16px] rounded-[50%] flex-none items-center bg-logo-green box-border flex h-[80px] justify-center relative w-[80px] z-[10] max-[991px]:p-[12px] max-[991px]:h-[60px] max-[991px]:w-[60px] max-[479px]:h-[65px] max-[479px]:w-[65px]">
                  <img alt="user icon" className="icon-image full [border:0px_none_currentcolor] box-border inline-block h-[100%] max-w-[100%] align-middle w-[100%]" loading="lazy" src="assets/69e5ba9a0ad02f44c0f3a881-group-2-.svg" />
                </div>
                <p className="pargraph-text bold box-border text-dark-green text-[20px] font-[700] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">Public social sentiment and <br className="box-border" />risk detection</p>
              </div>
              <div className="prtner-item items-center box-border gap-x-[20px] flex justify-start gap-y-[20px]" data-anim="slideInBottom" data-anim-delay="0" data-anim-media="all" data-anim-offset="10">
                <div className="icon-box light p-[16px] rounded-[50%] flex-none items-center bg-logo-green box-border flex h-[80px] justify-center relative w-[80px] z-[10] max-[991px]:p-[12px] max-[991px]:h-[60px] max-[991px]:w-[60px] max-[479px]:h-[65px] max-[479px]:w-[65px]">
                  <img alt="user icon" className="icon-image full [border:0px_none_currentcolor] box-border inline-block h-[100%] max-w-[100%] align-middle w-[100%]" loading="lazy" src="assets/69eaec10950bac9d3745a5ae-group-1-.svg" />
                </div>
                <p className="pargraph-text bold box-border text-dark-green text-[20px] font-[700] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">Internal communications risk analysis</p>
              </div>
              <div className="prtner-item items-center box-border gap-x-[20px] flex justify-start gap-y-[20px]" data-anim="slideInBottom" data-anim-delay="0" data-anim-media="all" data-anim-offset="10">
                <div className="icon-box light p-[16px] rounded-[50%] flex-none items-center bg-logo-green box-border flex h-[80px] justify-center relative w-[80px] z-[10] max-[991px]:p-[12px] max-[991px]:h-[60px] max-[991px]:w-[60px] max-[479px]:h-[65px] max-[479px]:w-[65px]">
                  <img alt="user icon" className="icon-image full [border:0px_none_currentcolor] box-border inline-block h-[100%] max-w-[100%] align-middle w-[100%]" loading="lazy" src="assets/69e6dd6b9f54faa2a9d2d600-group-5-.svg" />
                </div>
                <p className="pargraph-text bold box-border text-dark-green text-[20px] font-[700] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">Reputation and coordinated narrative intelligence</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
