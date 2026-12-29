// Arrow buttons (primary / secondary / primary-v2), shared by every page.
// The fill sweep, disc and arrow rotation on hover are Tailwind group-hover
// utilities carried in the className props (group/btn is on the link).
import type { AnchorHTMLAttributes } from "react";

export interface ArrowButtonProps
  extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label: string;
  className: string;
  textClassName: string;
  iconWrapClassName: string;
  fillClassName: string;
  arrowClassName: string;
  arrowSrc: string;
  arrowAlt: string;
}

function ArrowButton({
  label,
  className,
  textClassName,
  iconWrapClassName,
  fillClassName,
  arrowClassName,
  arrowSrc,
  arrowAlt,
  ...rest
}: ArrowButtonProps) {
  return (
    <a className={className} {...rest}>
      <div className={textClassName}>{label}</div>
      <div className={iconWrapClassName}>
        <img alt={arrowAlt} className={arrowClassName} loading="lazy" src={arrowSrc} />
      </div>
      <div className={fillClassName}></div>
    </a>
  );
}

export function PrimaryButton(props: ArrowButtonProps) {
  return <ArrowButton {...props} />;
}

export function SecondaryButton(props: ArrowButtonProps) {
  return <ArrowButton {...props} />;
}

export function PrimaryV2Button(props: ArrowButtonProps) {
  return <ArrowButton {...props} />;
}
