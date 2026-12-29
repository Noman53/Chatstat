// One feature row inside a pricing plan card (check/cross icon + label).
import type { ReactNode } from "react";

export default function PriceItem({
  className,
  iconClassName,
  iconSrc,
  iconAlt,
  textClassName,
  children,
}: {
  className: string;
  iconClassName: string;
  iconSrc: string;
  iconAlt: string;
  textClassName: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <img alt={iconAlt} className={iconClassName} loading="lazy" src={iconSrc} />
      <div className={textClassName}>{children}</div>
    </div>
  );
}
