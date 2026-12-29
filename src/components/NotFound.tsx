// Reference 404 page.
import { PrimaryButton, PrimaryV2Button, SecondaryButton } from "./Buttons";
export default function NotFound() {
  return (
    <div className="utility-page-wrap div-block items-center bg-neutral-gray box-border flex h-[100vh] justify-center max-h-[100%] max-w-[100%] w-[100vw]">
      <div className="utility-page-content items-center box-border gap-x-[20px] flex flex-col justify-center gap-y-[20px] text-center w-[350px]">
        <h2 className="big-text box-border text-brand-green text-[120px] font-[700] leading-[42px] mb-[0] mt-[0] max-[479px]:leading-[34px]">404</h2>
        <h2 className="heading box-border text-dark-blue text-[32px] font-[700] leading-[42px] mb-[0] mt-[0] max-[479px]:text-[24px] max-[479px]:leading-[34px]">Page Not Found</h2>
        <div className="text-block box-border text-dark-blue">The page you are looking for doesn't exist or has been moved</div>
        <PrimaryButton label={"Back To Home"} className={"primary-btn---default w-inline-block group/btn pt-[17px] pr-[76px] pb-[17px] pl-[30px] rounded-[38.29px] [border:1px_solid_#66ce74] overflow-clip items-center bg-white box-border text-dark-green flex text-[16px] justify-start max-w-[100%] min-h-[57px] relative no-underline [transition:color_.3s_ease] hover:[outline:0px_none_currentcolor] hover:text-white active:[outline:0px_none_currentcolor]"} textClassName={"btn-text full box-border relative whitespace-nowrap z-[2] max-[479px]:text-[16px]"} iconWrapClassName={"image-wrap-box m-[4px] p-[10px] top-[-2%] right-[0%] bottom-[0%] left-[auto] rounded-[50%] items-center bg-brand-green box-border flex h-[48px] justify-center absolute [transition:background-color_.3s_ease] w-[48px] z-[2] min-[1440px]:top-[-1.5%] min-[1920px]:top-[-.72px] group-hover/btn:bg-white"} fillClassName={"primary-btn-color inset-[0%] bg-brand-green box-border absolute [transition:width_.3s_ease] w-[0] z-[1] group-hover/btn:[width:100%]"} arrowClassName={"primary-arrow [border:0px_none_currentcolor] box-border inline-block h-[25px] max-w-[100%] object-contain [transition:transform_.3s_ease] align-middle w-[25px] group-hover/btn:[transform:rotate(-45deg)]"} arrowSrc={"assets/69e4691aa1a912bed4db0a93-vector-1-.svg"} arrowAlt={"Arrow icon\\n"} data-w-id="97a03b4f-c036-10ac-e556-c6ecca26dba9" data-wf--primary-btn---default--variant="base" href="#/" />
      </div>
    </div>
  );
}
