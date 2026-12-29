import { PrimaryButton, PrimaryV2Button, SecondaryButton } from "../components/Buttons";

export default function PricingSchool() {
  return (
    <div className="main-wrapper bg-white box-border">
      <section className="hero-section overflow-clip box-border block max-[991px]:bg-light-green max-[991px]:rounded-bl-[80px] max-[991px]:rounded-br-[80px]">
        <div className="w-layout-blockcontainer main-container w-container box-border block ml-[auto] mr-[auto] max-w-[1314px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[479px]:pl-[20px] max-[479px]:pr-[20px] min-[1440px]:max-w-[1312px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="hero-wrapper pricing items-center bg-light-green rounded-bl-[80px] rounded-br-[80px] box-border gap-x-[78px] flex auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] [justify-items:center] pb-[77px] pl-[70px] pt-[77px] gap-y-[78px] max-[991px]:pl-[0] max-[767px]:gap-x-[10px] max-[767px]:flex-col max-[767px]:flex-nowrap max-[767px]:pb-[60px] max-[767px]:pt-[60px] max-[767px]:gap-y-[10px] max-[479px]:items-stretch max-[479px]:justify-start max-[479px]:pb-[40px] max-[479px]:pt-[40px] min-[1440px]:pl-[80px]" data-anim="slideInTop" data-anim-delay="0" data-anim-media="main" data-anim-offset="0">
            <div className="hero-item-text-wrapper other box-border gap-x-[70px] flex flex-col flex-nowrap pb-[5px] gap-y-[70px] w-[51%] max-[991px]:w-[60%] max-[767px]:w-[100%] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px]">
              <div className="hero-heading-info-box other box-border gap-x-[25px] flex flex-col flex-nowrap gap-y-[25px]">
                <h1 className="heading-h1 m-[0] box-border text-[66px] font-[700] leading-[66px] max-[991px]:text-[48px] max-[991px]:leading-[1.2] max-[767px]:text-[42px] max-[767px]:leading-[42px] max-[479px]:leading-[1.1]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="main" data-anim-offset="0" data-w-id="b5071e4c-0859-4223-a59a-9fcbbb7fa919">Plans that fit{'\u2028'}<br className="box-border" />your school.</h1>
                <div className="pricing-para-box-wrap box-border max-w-[490px] max-[767px]:max-w-[100%]">
                  <p className="pargraph-text other _20px box-border text-dark-green text-[20px] font-[400] leading-[1.2] mb-[0] mt-[0] max-[479px]:text-[18px] max-[479px]:leading-[1.3] max-[479px]:w-[100%]" data-anim="slideInBottom" data-anim-delay="200" data-anim-media="main" data-anim-offset="0" data-w-id="b5071e4c-0859-4223-a59a-9fcbbb7fa921">Proactive online safety that supports students, families, and schools. Chatstat helps schools identify emerging online risks early while giving parents the tools to act.</p>
                </div>
              </div>
              <div className="hero-middle-box box-border gap-x-[21px] flex flex-col flex-nowrap gap-y-[21px] max-[479px]:mt-[0]" data-anim="slideInBottom" data-anim-delay="300" data-anim-media="main" data-anim-offset="0" data-w-id="b5071e4c-0859-4223-a59a-9fcbbb7fa925">
                <p className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">Contact us to discuss pricing and deployment</p>
                <div className="button-box-wrap box-border gap-x-[10px] flex gap-y-[10px] max-[991px]:items-start max-[991px]:flex-col max-[991px]:flex-nowrap max-[991px]:justify-between max-[767px]:justify-start max-[479px]:mb-[10px]">
                  <PrimaryButton label={"Contact us"} className={"primary-btn---default w-inline-block group/btn pt-[17px] pr-[76px] pb-[17px] pl-[30px] rounded-[38.29px] [border:1px_solid_#66ce74] overflow-clip items-center bg-white box-border text-dark-green flex text-[16px] justify-start max-w-[100%] min-h-[57px] relative no-underline [transition:color_.3s_ease] hover:[outline:0px_none_currentcolor] hover:text-white active:[outline:0px_none_currentcolor]"} textClassName={"btn-text full box-border relative whitespace-nowrap z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box m-[4px] p-[10px] top-[-2%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-green box-border flex h-[48px] justify-center absolute [transition:background-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:bg-white"} fillClassName={"primary-btn-color inset-[0%] bg-brand-green box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="97a03b4f-c036-10ac-e556-c6ecca26dba9" data-wf--primary-btn---default--variant="base" href="#/learn-more/contact" />
                  <SecondaryButton label={"Book a demo"} className={"secondary-btn---default w-inline-block group/btn pt-[7.5px] pr-[84px] pb-[7.5px] pl-[40px] rounded-[38.29px] [border:1px_solid_#2d96ff] overflow-clip flex-none items-center bg-white box-border text-dark-green flex text-[16px] justify-start max-w-[230px] min-h-[57px] relative text-center no-underline [transition:color_.3s_ease] hover:[outline:0px_none_currentcolor] hover:text-white active:[outline:0px_none_currentcolor]"} textClassName={"btn-text box-border relative z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box seondary m-[4px] p-[10px] top-[-2%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-blue box-border flex h-[48px] justify-center absolute [transition:background-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:bg-white"} fillClassName={"primary-btn-color secondary inset-[0%] bg-brand-blue box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="f96a60cc-1514-afb2-9b57-e78b7b1c0df9" href="#/book-a-meeting" />
                </div>
              </div>
            </div>
            <div className="hero-right-image-box other box-border w-[50%] max-[767px]:block max-[767px]:w-[100%]" data-anim="growIn" data-anim-delay="300" data-anim-media="main" data-anim-offset="0" data-w-id="b5071e4c-0859-4223-a59a-9fcbbb7fa92c">
              <img alt="Hero Image" className="hero-image pricing school [border:0px_none_currentcolor] box-border inline-block h-[100%] max-w-[100%] object-cover [transform:translate(-60px,-38px)scale(1.1)] align-middle w-[100%] max-[767px]:[transform:none]" loading="lazy" src="assets/69f2d94fc6ddfd54f5c14eb1-schoolpricing-header-kids-1-1.webp" />
            </div>
          </div>
        </div>
      </section>
      <section className="price-section box-border block pb-[40px] pt-[100px] max-[479px]:pb-[10px] max-[479px]:pt-[40px]">
        <div className="w-layout-blockcontainer main-container gap-87px w-container overflow-visible box-border block ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="top-heading-box-wrapper sub items-center box-border gap-x-[16px] flex flex-col flex-nowrap justify-center mb-[30px] gap-y-[16px] text-center">
            <h2 className="heading-h2 green box-border text-dark-green text-[42px] font-[700] leading-[45px] mb-[14px] mt-[0] max-[767px]:text-[32px] max-[479px]:text-[24px] max-[479px]:leading-[1.4] max-[479px]:mb-[0]">
              <span className="green-text box-border text-brand-green">Choose the Plan that's Right for You</span>
            </h2>
            <div className="pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="main" data-anim-offset="10" data-w-id="b5071e4c-0859-4223-a59a-9fcbbb7faa1e">Schools partner with Chatstat so that every parent receives free access to the Complete Plan</div>
          </div>
          <div className="price-grid box-border gap-x-[12px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] gap-y-[12px] max-[991px]:grid-cols-[1fr_1fr] max-[767px]:grid-cols-[1fr] max-[479px]:gap-x-[16px] max-[479px]:gap-y-[16px]">
            <div className="price-box felx py-[42px] px-[45px] rounded-[60px] [border:1px_solid_#66ce74] box-border gap-x-[20px] flex flex-col flex-nowrap justify-between relative gap-y-[20px] max-[479px]:pl-[30px] max-[479px]:pr-[30px]" data-anim="slideInBottom" data-anim-delay="0" data-anim-media="main" data-anim-offset="10" data-w-id="b5071e4c-0859-4223-a59a-9fcbbb7faa21">
              <div className="top-info-main-box school box-border gap-x-[5px] flex flex-col flex-nowrap mb-[20px] gap-y-[5px]">
                <h2 className="content-heading _36px center box-border text-dark-green text-[36px] font-[700] leading-[46px] mb-[0] mt-[0] text-center">Small <br className="box-border" />Schools{'\u2028'}</h2>
                <p className="pargraph-text center box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] text-center max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">≤500 students</p>
              </div>
              <div className="small-single-title gap box-border mt-[20px] max-[767px]:mt-[0]">
                <h3 className="heading-h1 section center box-border text-[66px] font-[700] leading-[66px] mb-[0] mt-[0] text-center max-[991px]:text-[48px] max-[991px]:leading-[1.2] max-[767px]:text-[42px] max-[767px]:leading-[42px] max-[479px]:text-[36px] max-[479px]:leading-[1.1]">
                  <span className="green-text _42px box-border text-brand-green text-[42px] leading-[42px] max-[767px]:text-[32px]">$6/student</span>
                </h3>
                <p className="pargraph-text center box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] text-center max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">or $2,500 minimum</p>
              </div>
              <div className="button-holder box-border mb-[30px] mt-[20px] max-[479px]:mb-[0]">
                <PrimaryButton label={"Contact us"} className={"primary-btn---default w-inline-block group/btn pt-[17px] pr-[76px] pb-[17px] pl-[30px] rounded-[38.29px] [border:1px_solid_#66ce74] overflow-clip items-center bg-white box-border text-dark-green flex text-[16px] justify-start max-w-[100%] min-h-[57px] relative no-underline [transition:color_.3s_ease] hover:[outline:0px_none_currentcolor] hover:text-white active:[outline:0px_none_currentcolor]"} textClassName={"btn-text w-variant-e8704366-3f38-016d-f99c-348c13b69cad full box-border text-[24px] relative whitespace-nowrap z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box w-variant-e8704366-3f38-016d-f99c-348c13b69cad m-[4px] p-[10px] top-[-1%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-green box-border flex h-[48px] justify-center absolute [transition:background-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:bg-white"} fillClassName={"primary-btn-color inset-[0%] bg-brand-green box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="97a03b4f-c036-10ac-e556-c6ecca26dba9" data-wf--primary-btn---default--variant="big-text" href="#/learn-more/contact" />
              </div>
            </div>
            <div className="price-box felx py-[42px] px-[45px] rounded-[60px] [border:1px_solid_#66ce74] box-border gap-x-[20px] flex flex-col flex-nowrap justify-between relative gap-y-[20px] max-[479px]:pl-[30px] max-[479px]:pr-[30px]" data-anim="slideInBottom" data-anim-delay="200" data-anim-media="main" data-anim-offset="10" data-w-id="b5071e4c-0859-4223-a59a-9fcbbb7faa40">
              <div className="top-info-main-box school box-border gap-x-[5px] flex flex-col flex-nowrap mb-[20px] gap-y-[5px]">
                <h2 className="content-heading _36px center full box-border text-dark-green text-[36px] font-[700] leading-[46px] mb-[0] mt-[0] text-center">Medium <br className="box-border" />Schools</h2>
                <p className="pargraph-text center box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] text-center max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">501–1,000 students</p>
              </div>
              <h3 className="heading-h1 section center box-border text-[66px] font-[700] leading-[66px] mb-[0] mt-[0] text-center max-[991px]:text-[48px] max-[991px]:leading-[1.2] max-[767px]:text-[42px] max-[767px]:leading-[42px] max-[479px]:text-[36px] max-[479px]:leading-[1.1]">
                <span className="green-text _42px box-border text-brand-green text-[42px] leading-[42px] max-[767px]:text-[32px]">$5/student</span>
              </h3>
              <div className="button-holder auto box-border mb-[30px] mt-[20px] max-[479px]:mb-[0]">
                <PrimaryButton label={"Contact us"} className={"primary-btn---default w-inline-block group/btn pt-[17px] pr-[76px] pb-[17px] pl-[30px] rounded-[38.29px] [border:1px_solid_#66ce74] overflow-clip items-center bg-white box-border text-dark-green flex text-[16px] justify-start max-w-[100%] min-h-[57px] relative no-underline [transition:color_.3s_ease] hover:[outline:0px_none_currentcolor] hover:text-white active:[outline:0px_none_currentcolor]"} textClassName={"btn-text w-variant-e8704366-3f38-016d-f99c-348c13b69cad full box-border text-[24px] relative whitespace-nowrap z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box w-variant-e8704366-3f38-016d-f99c-348c13b69cad m-[4px] p-[10px] top-[-1%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-green box-border flex h-[48px] justify-center absolute [transition:background-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:bg-white"} fillClassName={"primary-btn-color inset-[0%] bg-brand-green box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="97a03b4f-c036-10ac-e556-c6ecca26dba9" data-wf--primary-btn---default--variant="big-text" href="#/learn-more/contact" />
              </div>
            </div>
            <div className="price-box felx py-[42px] px-[45px] rounded-[60px] [border:1px_solid_#66ce74] box-border gap-x-[20px] flex flex-col flex-nowrap justify-between relative gap-y-[20px] max-[479px]:pl-[30px] max-[479px]:pr-[30px]" data-anim="slideInBottom" data-anim-delay="300" data-anim-media="main" data-anim-offset="10" data-w-id="b5071e4c-0859-4223-a59a-9fcbbb7faa5b">
              <div className="top-info-main-box school box-border gap-x-[5px] flex flex-col flex-nowrap mb-[20px] gap-y-[5px]">
                <h2 className="content-heading _36px center box-border text-dark-green text-[36px] font-[700] leading-[46px] mb-[0] mt-[0] text-center">Large <br className="box-border" />Schools</h2>
                <p className="pargraph-text center box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] text-center max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]">1,001+ students</p>
              </div>
              <h3 className="heading-h1 section center box-border text-[66px] font-[700] leading-[66px] mb-[0] mt-[0] text-center max-[991px]:text-[48px] max-[991px]:leading-[1.2] max-[767px]:text-[42px] max-[767px]:leading-[42px] max-[479px]:text-[36px] max-[479px]:leading-[1.1]">
                <span className="green-text _42px box-border text-brand-green text-[42px] leading-[42px] max-[767px]:text-[32px]">$4/student</span>
              </h3>
              <div className="button-holder box-border mb-[30px] mt-[20px] max-[479px]:mb-[0]">
                <PrimaryButton label={"Contact us"} className={"primary-btn---default w-inline-block group/btn pt-[17px] pr-[76px] pb-[17px] pl-[30px] rounded-[38.29px] [border:1px_solid_#66ce74] overflow-clip items-center bg-white box-border text-dark-green flex text-[16px] justify-start max-w-[100%] min-h-[57px] relative no-underline [transition:color_.3s_ease] hover:[outline:0px_none_currentcolor] hover:text-white active:[outline:0px_none_currentcolor]"} textClassName={"btn-text w-variant-e8704366-3f38-016d-f99c-348c13b69cad full box-border text-[24px] relative whitespace-nowrap z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box w-variant-e8704366-3f38-016d-f99c-348c13b69cad m-[4px] p-[10px] top-[-1%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-green box-border flex h-[48px] justify-center absolute [transition:background-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:bg-white"} fillClassName={"primary-btn-color inset-[0%] bg-brand-green box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\n"} data-w-id="97a03b4f-c036-10ac-e556-c6ecca26dba9" data-wf--primary-btn---default--variant="big-text" href="#/learn-more/contact" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="discover-what-s-included-section school box-border block pb-[119px] pt-[50px] max-[767px]:pb-[63px]">
        <div className="w-layout-blockcontainer main-container gap-87px w-container overflow-visible box-border block ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="discover-what-s-included-wrapper box-border gap-x-[55px] flex flex-col flex-nowrap gap-y-[55px]">
            <div className="top-heading-box-wrapper items-center box-border flex justify-center text-center">
              <h2 className="heading-h2 green box-border text-dark-green text-[42px] font-[700] leading-[45px] mb-[14px] mt-[0] max-[767px]:text-[32px] max-[479px]:text-[24px] max-[479px]:leading-[1.4] max-[479px]:mb-[0]">
                <span className="green-text box-border text-brand-green">Discover What’s Included</span>
              </h2>
            </div>
            <div className="discover-what-info-tabel box-border max-[479px]:pb-[10px]">
              <div className="table-parent-wrap-box box-border gap-x-[82px] flex flex-col flex-nowrap gap-y-[82px] max-[767px]:gap-x-[50px] max-[767px]:gap-y-[50px] max-[479px]:gap-x-[40px] max-[479px]:gap-y-[40px]">
                <div className="main-table-wrapper box-border gap-x-[41px] flex flex-col flex-nowrap gap-y-[41px] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px]" data-w-id="43c0d326-3db3-ed10-a8cf-9440de0ff5ce">
                  <div className="top-table-main-heading box-border">
                    <div className="heading-box-wrap _3-3 [border-bottom:3px_solid_#2b4030] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[21px] gap-y-[16px] max-[767px]:border-b-[2px]">
                      <div className="single-heading-info items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">
                          <strong className="box-border font-[700]">Coverage</strong>
                        </div>
                      </div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center">
                        <div className="pargraph-text bold green _14px box-border text-brand-green text-[20px] font-[700] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">School Rollout (Included)</div>
                      </div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center">
                        <div className="pargraph-text bold green _14px box-border text-brand-green text-[20px] font-[700] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Optional Setup & PD</div>
                      </div>
                    </div>
                  </div>
                  <div className="table-info-box-wrap box-border gap-x-[21px] flex flex-col flex-nowrap gap-y-[21px]">
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Student coverage</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="icon-with-text items-center box-border gap-x-[11px] flex justify-start gap-y-[11px] max-[479px]:w-[100%]">
                          <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                          <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Based on enrollment</div>
                        </div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Plan level</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="icon-with-text items-center box-border gap-x-[11px] flex justify-start gap-y-[11px] max-[479px]:w-[100%]">
                          <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                          <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Complete Plan</div>
                        </div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] gap-y-[16px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Cost to parents</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="icon-with-text mid items-center box-border gap-x-[11px] flex justify-start gap-y-[11px] max-[479px]:gap-x-[34px] max-[479px]:gap-y-[34px] max-[479px]:w-[100%]">
                          <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                          <div className="pargraph-text _14px mid box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Free</div>
                        </div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="main-table-wrapper box-border gap-x-[41px] flex flex-col flex-nowrap gap-y-[41px] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px]" data-w-id="43c0d326-3db3-ed10-a8cf-9440de0ff5ef">
                  <div className="top-table-main-heading box-border">
                    <div className="heading-box-wrap [border-bottom:3px_solid_#2b4030] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[21px] gap-y-[16px] max-[767px]:border-b-[2px]">
                      <div className="single-heading-info items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">
                          <strong className="box-border font-[700]">Privacy & Safety Alerts</strong>
                        </div>
                      </div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center"></div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center"></div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center"></div>
                    </div>
                  </div>
                  <div className="table-info-box-wrap box-border gap-x-[21px] flex flex-col flex-nowrap gap-y-[21px]">
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Real-time safety alerts</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Privacy setting change alerts</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] gap-y-[16px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Deleted content alerts</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="main-table-wrapper box-border gap-x-[41px] flex flex-col flex-nowrap gap-y-[41px] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px]" data-w-id="63481bcf-c6f0-f09b-e951-683b2dccc7d3">
                  <div className="top-table-main-heading box-border">
                    <div className="heading-box-wrap _3-3 [border-bottom:3px_solid_#2b4030] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[21px] gap-y-[16px] max-[767px]:border-b-[2px]">
                      <div className="single-heading-info items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">
                          <strong className="box-border font-[700]"> Monitoring & <br className="box-border" />Risk Detection</strong>
                        </div>
                      </div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center"></div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center"></div>
                    </div>
                  </div>
                  <div className="table-info-box-wrap box-border gap-x-[21px] flex flex-col flex-nowrap gap-y-[21px]">
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Bullying detection</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Online predator detection</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Violent or harmful content</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Mental health risk indicators</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] gap-y-[16px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Comment monitoring</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="main-table-wrapper box-border gap-x-[41px] flex flex-col flex-nowrap gap-y-[41px] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px]" data-w-id="99d5d089-b864-43ce-a905-eb7392c8623f">
                  <div className="top-table-main-heading box-border">
                    <div className="heading-box-wrap _3-3 [border-bottom:3px_solid_#2b4030] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[21px] gap-y-[16px] max-[767px]:border-b-[2px]">
                      <div className="single-heading-info items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">
                          <strong className="box-border font-[700]">Reporting & Insights</strong>
                        </div>
                      </div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center"></div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center"></div>
                    </div>
                  </div>
                  <div className="table-info-box-wrap box-border gap-x-[21px] flex flex-col flex-nowrap gap-y-[21px]">
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Safety summaries & insights</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] gap-y-[16px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Ongoing monitoring reports</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="main-table-wrapper box-border gap-x-[41px] flex flex-col flex-nowrap gap-y-[41px] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px]" data-w-id="9c71f8fc-700a-416e-359b-6e56e7caabf8">
                  <div className="top-table-main-heading box-border">
                    <div className="heading-box-wrap _3-3 [border-bottom:3px_solid_#2b4030] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[21px] gap-y-[16px] max-[767px]:border-b-[2px]">
                      <div className="single-heading-info items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">
                          <strong className="box-border font-[700]">Guidance & Support</strong>
                        </div>
                      </div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center"></div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center"></div>
                    </div>
                  </div>
                  <div className="table-info-box-wrap box-border gap-x-[21px] flex flex-col flex-nowrap gap-y-[21px]">
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Step-by-step response guidance</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] gap-y-[16px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Escalation recommendations</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="cross icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eedbcf6489174bce841d49-layer-2.svg" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="main-table-wrapper box-border gap-x-[41px] flex flex-col flex-nowrap gap-y-[41px] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px]" data-w-id="a391287c-7adf-c657-5df0-b539a5d32619">
                  <div className="top-table-main-heading box-border">
                    <div className="heading-box-wrap _3-3 [border-bottom:3px_solid_#2b4030] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[21px] gap-y-[16px] max-[767px]:border-b-[2px]">
                      <div className="single-heading-info items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">
                          <strong className="box-border font-[700]">Setup & Enablement</strong>
                        </div>
                      </div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center"></div>
                      <div className="single-heading-info items-center box-border flex justify-center text-center"></div>
                    </div>
                  </div>
                  <div className="table-info-box-wrap box-border gap-x-[21px] flex flex-col flex-nowrap gap-y-[21px]">
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">School staff onboarding</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Parent launch night</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 bottom-border [border-bottom:1px_solid_#f3f3f3] items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] pb-[36px] gap-y-[16px] max-[479px]:pb-[20px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Staff training sessions</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                    </div>
                    <div className="table-wrap-box _3-3 items-center box-border gap-x-[16px] grid auto-cols-[1fr] grid-cols-[1fr_1fr_1fr] grid-rows-[auto] [justify-items:stretch] gap-y-[16px]">
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <div className="pargraph-text _14px box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:text-[12px] max-[479px]:leading-[1.3] max-[479px]:text-center">Communications toolkit</div>
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                      <div className="table-info-box items-center box-border flex justify-center text-center">
                        <img alt="check icon" className="check-icon [border:0px_none_currentcolor] flex-none box-border inline-block mt-[2px] max-w-[100%] align-middle w-[29px] max-[479px]:w-[20px]" loading="lazy" src="assets/69eb0321c26f969f5ea48459-layer-2.svg" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
