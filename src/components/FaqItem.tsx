// One FAQ accordion item (data in data/faq.ts). Open/close behaviour is
// attached by hooks/useInteractions.ts via the w-dropdown class hooks.
import { FAQ_BLOCK_CLASSES, RichBlocks, RichInline } from "./RichText";
import type { FaqItemData } from "../data/faq";

const WRAP_CLASS = "faq-content-box-wrapper pt-[33px] pr-[94px] pb-[0] pl-[94px] rounded-[60px] bg-neutral-gray box-border max-[767px]:pl-[40px] max-[767px]:pr-[40px] max-[479px]:p-[20px] max-[479px]:rounded-[30px]";
const ITEM_BOX_CLASS = "faq-item-box box-border";
const DROPDOWN_CLASS = "faq faq-list w-dropdown rounded-[8px] overflow-hidden bg-transparent box-border inline-block ml-[0] mr-[0] relative text-left w-[100%] z-[900]";
const TOGGLE_CLASS = "faq-title w-dropdown-toggle p-[0] [-webkit-user-select:none] box-border text-[#222] cursor-pointer flex flex-col flex-nowrap ml-[auto] mr-[auto] relative text-left no-underline select-none align-top whitespace-nowrap w-[100%] z-[2] focus:[outline:0px_none_currentcolor] focus-visible:[outline:0px_none_currentcolor]";
const TITLE_WRAP_CLASS = "faq-title-wrapper items-center box-border gap-x-[16px] flex justify-between gap-y-[16px] whitespace-pre-wrap";
const TITLE_CLASS = "paragraph-regular-bg text-weight-bold box-border text-dark-green text-[24px] font-[700] leading-[1.2] mb-[0] max-[479px]:text-[16px]";
const ICON_BOX_CLASS = "faq-icon p-[4px] rounded-[99px] flex-none items-center box-border text-[#23272f] flex justify-center";
const ICON_CLASS = "icon-x-small [border:0px_none_currentcolor] flex-none items-center box-border flex h-[16px] justify-center max-w-[100%] [transform:rotate(180deg)] [transition:transform_.4s_cubic-bezier(.25,.46,.45,.94)] align-middle w-[27px] max-[479px]:w-[16px]";
const CONTENT_CLASS = "faq-content w-dropdown-list overflow-hidden bg-[#0000] box-border block mt-[0] min-w-[100%] pb-[35px] relative max-[479px]:pb-[0]";
const FAQ_TAB_CLASS = "faq-tab pt-[51px] pr-[16px] pb-[19px] pl-[0] box-border gap-x-[12px] flex flex-col flex-nowrap gap-y-[12px] [transition:opacity_.4s_cubic-bezier(.25,.46,.45,.94),transform_.4s_cubic-bezier(.25,.46,.45,.94)] w-[98%] max-[767px]:w-[100%] max-[479px]:pb-[0] max-[479px]:pt-[20px]";
const CONTENT_WRAP_CLASS = "faq-content-wrap-box box-border gap-x-[30px] flex flex-col flex-nowrap gap-y-[30px]";
const BOX_CLASS = "faq-content-box box-border";

export default function FaqItem(item: FaqItemData) {
  return (
    <div className={WRAP_CLASS} {...item.wrapperAttrs}>
      <div className={ITEM_BOX_CLASS}>
        <div className={DROPDOWN_CLASS} {...item.dropdownAttrs}>
          <div className={TOGGLE_CLASS}>
            <div className={TITLE_WRAP_CLASS}>
              <div className={TITLE_CLASS}>
                <RichInline nodes={item.title} classes={FAQ_BLOCK_CLASSES} />
              </div>
              <div className={ICON_BOX_CLASS}>
                <img alt="" className={ICON_CLASS} loading="lazy" src="assets/69f6bd7bdeef48ba7faf4ced-layer-2-1-.svg" />
              </div>
            </div>
          </div>
          <nav className={CONTENT_CLASS}>
            <div className={FAQ_TAB_CLASS}>
              <div className={CONTENT_WRAP_CLASS}>
                {item.boxes.map((box, i) =>
                  box.blocks ? (
                    <div key={i} className={BOX_CLASS}>
                      <RichBlocks blocks={box.blocks} classes={FAQ_BLOCK_CLASSES} />
                    </div>
                  ) : (
                    <RichBlocks key={i} blocks={[box.bare!]} classes={FAQ_BLOCK_CLASSES} />
                  )
                )}
              </div>
              {item.after && (
                <RichBlocks blocks={item.after} classes={FAQ_BLOCK_CLASSES} />
              )}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
