// One testimonial card, used in the static grid and the Swiper slider.
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  image: string;
}

const BOX_CLASS = "result-box pt-[36px] pr-[115px] pb-[36px] pl-[130px] rounded-[20px_130px_20px_20px] [border:3px_solid_#66ce74] box-border gap-x-[13px] flex flex-col flex-nowrap min-w-[100%] gap-y-[13px] max-[767px]:pl-[30px] max-[767px]:pr-[70px]";
const QUOTE_CLASS = "pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]";
const INFO_CLASS = "user-info-box items-center box-border gap-x-[17px] flex justify-start gap-y-[17px]";
const IMAGE_BOX_CLASS = "user-image-box rounded-[50%] overflow-clip flex-none box-border h-[68px] w-[68px]";
const IMAGE_CLASS = "user-image [border:0px_none_currentcolor] box-border inline-block max-w-[100%] align-middle";
const NAME_CLASS = "pargraph-text box-border text-dark-green text-[20px] font-[400] leading-[1.3] mb-[0] mt-[0] max-[991px]:text-[18px] max-[991px]:leading-[28px] max-[767px]:text-[16px] max-[767px]:leading-[26px] max-[479px]:leading-[1.5]";
const STRONG_CLASS = "box-border font-[700]";

export default function TestimonialCard(t: Testimonial) {
  return (
    <div className={BOX_CLASS}>
      <p className={QUOTE_CLASS}>{t.quote}</p>
      <div className={INFO_CLASS}>
        <div className={IMAGE_BOX_CLASS}>
          <img alt="user" className={IMAGE_CLASS} loading="lazy" src={t.image} />
        </div>
        <p className={NAME_CLASS}>
          <strong className={STRONG_CLASS}>{t.name}</strong> {t.role}
        </p>
      </div>
    </div>
  );
}
