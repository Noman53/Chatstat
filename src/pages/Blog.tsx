import BlogCard from "../components/BlogCard";
import { BLOG_POSTS } from "../data/blog";

export default function Blog() {
  return (
    <div className="main-wrapper bg-white box-border">
      <section className="hero-section overflow-clip box-border block max-[991px]:bg-light-green max-[991px]:rounded-bl-[80px] max-[991px]:rounded-br-[80px]">
        <div className="w-layout-blockcontainer main-container w-container box-border block ml-[auto] mr-[auto] max-w-[1314px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[479px]:pl-[20px] max-[479px]:pr-[20px] min-[1440px]:max-w-[1312px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="hero-wrapper pricing items-center bg-light-green rounded-bl-[80px] rounded-br-[80px] box-border gap-x-[78px] flex auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] [justify-items:center] pb-[77px] pl-[70px] pt-[77px] gap-y-[78px] max-[991px]:pl-[0] max-[767px]:gap-x-[10px] max-[767px]:flex-col max-[767px]:flex-nowrap max-[767px]:pb-[60px] max-[767px]:pt-[60px] max-[767px]:gap-y-[10px] max-[479px]:items-stretch max-[479px]:justify-start max-[479px]:pb-[40px] max-[479px]:pt-[40px] min-[1440px]:pl-[80px]" data-anim="slideInTop" data-anim-delay="0" data-anim-media="main" data-anim-offset="0">
            <div className="hero-item-text-wrapper other box-border gap-x-[70px] flex flex-col flex-nowrap pb-[5px] gap-y-[70px] w-[51%] max-[991px]:w-[60%] max-[767px]:w-[100%] max-[479px]:gap-x-[20px] max-[479px]:gap-y-[20px]">
              <div className="hero-heading-info-box other internship box-border gap-x-[40px] flex flex-col flex-nowrap gap-y-[40px] w-[650px] max-[991px]:w-[556px] max-[767px]:!max-w-[100%] max-[767px]:!w-[100%]">
                <h1 className="heading-h1 m-[0] box-border text-[66px] font-[700] leading-[66px] max-[991px]:text-[48px] max-[991px]:leading-[1.2] max-[767px]:text-[42px] max-[767px]:leading-[42px] max-[479px]:leading-[1.1]" data-anim="slideInBottom" data-anim-delay="100" data-anim-media="main" data-anim-offset="0" data-w-id="2770c744-bfdb-c275-f4b1-ea31bbcccfb1">News, updates<br className="box-border" /><span className="span-green box-border text-brand-green">and insights.</span></h1>
                <div className="pricing-para-box-wrap wrap width box-border max-w-[400px] max-[479px]:w-[100%]">
                  <p className="pargraph-text _20px other box-border text-dark-green text-[20px] font-[400] leading-[1.2] mb-[0] mt-[0] max-[479px]:text-[18px] max-[479px]:leading-[1.3] max-[479px]:w-[100%]" data-anim="slideInBottom" data-anim-delay="200" data-anim-media="main" data-anim-offset="0" data-w-id="2770c744-bfdb-c275-f4b1-ea31bbcccfb9">Welcome to our Chatstat blog, your source for staying up-to-date{'\u2028'}with Chatstat and beyond</p>
                </div>
              </div>
            </div>
            <div className="hero-right-image-box other box-border w-[50%] max-[767px]:block max-[767px]:w-[100%]" data-anim="growIn" data-anim-delay="300" data-anim-media="main" data-anim-offset="0" data-w-id="2770c744-bfdb-c275-f4b1-ea31bbcccfc4">
              <img alt="Hero Image" className="hero-image pricing blog [border:0px_none_currentcolor] box-border inline-block h-[100%] max-w-[100%] object-cover [transform:translate(-71px)scale(1.1)] align-middle w-[100%] max-[991px]:[transform:translate(-60px,-30px)scale(1.3)] max-[767px]:[transform:none] max-[479px]:mt-[22px]" loading="lazy" src="assets/69f96c92136f64c279060076-layer-2-5-1-.webp" />
            </div>
          </div>
        </div>
      </section>
      <section className="blog-section box-border block pb-[100px] pt-[100px] max-[479px]:pt-[60px]">
        <div className="w-layout-blockcontainer main-container gap-87px w-container overflow-visible box-border block ml-[auto] mr-[auto] max-w-[1150px] pl-[30px] pr-[30px] w-[100%] max-[991px]:max-w-[none] max-[767px]:pl-[27px] max-[767px]:pr-[27px] max-[479px]:pl-[20px] max-[479px]:pr-[20px] before:content-['_'] before:table before:[grid-area:1/1/2/2] after:clear-both after:content-['_'] after:table after:[grid-area:1/1/2/2]">
          <div className="blog-wrappeer box-border gap-x-[59px] flex flex-col flex-nowrap gap-y-[59px]">
            <div className="top-heading-box-wrapper items-center box-border flex justify-center text-center" data-anim="slideInBottom" data-anim-delay="120" data-anim-media="main" data-anim-offset="0" data-w-id="58bd7856-e370-dead-c039-bfd1d856a205">
              <h2 className="heading-h2 box-border text-dark-green text-[42px] font-[700] leading-[52px] mb-[0] mt-[0] max-[767px]:text-[32px] max-[767px]:leading-[42px] max-[479px]:text-[24px] max-[479px]:leading-[30px]">Article Posts</h2>
            </div>
            <div className="blog-item-box-wrap box-border" data-anim="slideInBottom" data-anim-delay="150" data-anim-media="main" data-anim-offset="0" data-w-id="c5be7d43-78fb-bcb9-d993-282e3c11b012">
              <div className="blog-card-box box-border">
                <div className="w-dyn-list box-border">
                  <div className={"blog-list w-dyn-items box-border gap-x-[39px] grid auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] gap-y-[35px] w-[100%] max-[767px]:gap-x-[20px] max-[767px]:grid-cols-[1fr] max-[767px]:gap-y-[20px]"} role="list">
                    {BLOG_POSTS.map((post) => (
                      <BlogCard key={post.href} {...post} />
                    ))}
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
