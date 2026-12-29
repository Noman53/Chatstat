// One article card on the blog index (data in data/blog.ts).
import type { BlogPost } from "../data/blog";

const ITEM_CLASS = "blog-item w-dyn-item group/blog box-border";
const LINK_CLASS = "link-block w-inline-block bg-[#0000] box-border text-dark-green inline-block h-[100%] max-w-[100%] no-underline w-[100%] hover:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor]";
const CARD_CLASS = "blog-card rounded-[20px_20px_60px_60px] [border:1px_solid_#66ce74] overflow-clip box-border h-[100%] [transition:background-color_.5s_ease] w-[100%] max-[767px]:rounded-bl-[40px] max-[767px]:rounded-br-[40px] group-hover/blog:bg-brand-green group-hover/blog:[transition-duration:.4s] hover:bg-brand-green hover:[transition-duration:.4s]";
const IMAGE_BOX_CLASS = "blog-top-image-box overflow-clip box-border";
const IMAGE_CLASS = "blog-image [border:0px_none_currentcolor] box-border inline-block h-[257px] max-w-[100%] object-cover [transition:transform_.5s_ease] align-middle w-[100%] max-[767px]:h-[230px] group-hover/blog:[transform:scale(1.05)] group-hover/blog:[transition-duration:.4s]";
const DETAILS_CLASS = "blog-details-box-wrapper pt-[10px] pr-[24px] pb-[32px] pl-[24px] items-start box-border gap-x-[23px] flex flex-col flex-nowrap justify-start gap-y-[23px]";
const CATEGORY_OUTER_CLASS = "box-border";
const CATEGORY_BOX_CLASS = "category-box hide py-[5px] px-[20px] rounded-[38.29px] bg-bright-yellow box-border hidden";
const CATEGORY_CLASS = "pargraph-text _16px blod box-border text-dark-green text-[16px] font-[700] leading-[1.3] mb-[0] mt-[0]";
const CATEGORY_EMPTY_CLASS = "pargraph-text _16px blod w-dyn-bind-empty box-border text-dark-green !hidden text-[16px] font-[700] leading-[1.3] mb-[0] mt-[0]";
const HEADING_BOX_CLASS = "blog-heading-box box-border max-w-[70%] max-[991px]:max-w-[none]";
const TITLE_CLASS = "heading-h3 _24px box-border text-[24px] font-[700] leading-[1.3] mb-[0] mt-[0] max-[479px]:text-[20px]";

export default function BlogCard(post: BlogPost) {
  return (
    <div className={ITEM_CLASS} role="listitem">
      <a className={LINK_CLASS} href={post.href}>
        <div className={CARD_CLASS}>
          <div className={IMAGE_BOX_CLASS}>
            <img alt={post.imageAlt} className={IMAGE_CLASS} loading="lazy" src={post.image} />
          </div>
          <div className={DETAILS_CLASS}>
            <div className={CATEGORY_OUTER_CLASS}>
              <div className={CATEGORY_BOX_CLASS}>
                <p className={post.category ? CATEGORY_CLASS : CATEGORY_EMPTY_CLASS}>
                  {post.category}
                </p>
              </div>
            </div>
            <div className={HEADING_BOX_CLASS}>
              <h3 className={TITLE_CLASS}>{post.title}</h3>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}
