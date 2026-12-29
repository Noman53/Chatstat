// Legal document layout (privacy, terms, cookie policy, ...). Content is
// structured data in data/legal.ts.
import { LEGAL_BLOCK_CLASSES, RichBlocks } from "./RichText";
import type { LegalPageData } from "../data/legal";

const SECTION_CLASSES: Record<string, string> = {
  "legal-section": "legal-section pt-[16px] pr-[5%] pb-[0] pl-[5%] bg-white box-border block",
  "legal-section-mid": "legal-section-mid py-[0] px-[5%] bg-white box-border block",
  "legal-section-end": "legal-section-end pt-[0] pr-[5%] pb-[100px] pl-[5%] bg-white box-border block max-[479px]:pb-[70px]",
};

export default function LegalPage({ page }: { page: LegalPageData }) {
  return (
    <div className="main-wrapper bg-white box-border">
      <section className="legal-hero pt-[150px] pr-[5%] pb-[36px] pl-[5%] bg-white box-border block">
        <div className="legal-hero-inner my-[0] mx-[auto] box-border max-w-[820px]">
          <h1 className="legal-h1 mt-[0] mr-[0] mb-[16px] ml-[0] box-border text-[#24412f] text-[44px] font-[700] leading-[1.15]">{page.heading}</h1>
          {page.meta.map((line) => (
            <p key={line} className="legal-meta mt-[0] mr-[0] mb-[4px] ml-[0] box-border text-[#5a6b60] text-[15px] leading-[1.5]">
              {line}
            </p>
          ))}
        </div>
      </section>
      {page.sections.map((section, i) => (
        <section key={i} className={SECTION_CLASSES[section.variant]}>
          <div className="legal-doc my-[0] mx-[auto] box-border text-[#2b3a31] text-[16px] leading-[1.7] max-w-[820px]">
            <RichBlocks blocks={section.blocks} classes={LEGAL_BLOCK_CLASSES} />
          </div>
        </section>
      ))}
    </div>
  );
}
