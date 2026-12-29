// Structured rich text: article bodies, legal documents and FAQ answers
// are stored as data (data/articles.ts, data/legal.ts, data/faq.ts) and
// rendered here as JSX. Class strings are Tailwind utilities; each context
// (article / legal / faq) has its own default class per block type, and a
// block may carry a className override when it differs from the default.
import type { ReactNode } from "react";

export type InlineNode =
  | string
  | { br: true }
  | { strong: InlineNode[]; className?: string }
  | { em: InlineNode[]; className?: string }
  | { a: { href: string; target?: string; className?: string; children: InlineNode[] } }
  | { span: { className: string; children: InlineNode[] } };

export interface ListData {
  className?: string;
  role?: string;
  items: { inline?: InlineNode[]; blocks?: Block[]; className?: string }[];
}

export type Block =
  | { p: InlineNode[]; className?: string; attrs?: Record<string, string> }
  | { h1: InlineNode[]; className?: string; attrs?: Record<string, string> }
  | { h2: InlineNode[]; className?: string; attrs?: Record<string, string> }
  | { h3: InlineNode[]; className?: string; attrs?: Record<string, string> }
  | { h4: InlineNode[]; className?: string; attrs?: Record<string, string> }
  | { ul: ListData }
  | { ol: ListData }
  | { table: { head: InlineNode[][]; rows: InlineNode[][][] } }
  | { div: { className: string; blocks: Block[] } }
  | { img: { src: string; alt: string; className: string } };

export type BlockClasses = Record<string, string>;

export const ARTICLE_BLOCK_CLASSES: BlockClasses = {
  "h2": "box-border text-[32px] font-[700] leading-[42px] mb-[20px] mt-[20px] max-[479px]:text-[24px] max-[479px]:leading-[34px]",
  "ul": "overflow-hidden box-border text-[18px] leading-[28px] mb-[10px] mt-[0] pl-[40px] max-[767px]:text-[16px] max-[767px]:leading-[26px]",
  "li": "box-border",
  "p": "box-border text-[18px] leading-[1.3] mb-[10px] mt-[0] max-[767px]:text-[16px]",
  "h3": "box-border text-[24px] font-[700] leading-[30px] mb-[10px] mt-[20px]",
  "ol": "overflow-hidden box-border text-[18px] leading-[28px] mb-[10px] mt-[0] pl-[40px] max-[767px]:text-[16px] max-[767px]:leading-[26px]",
  "h4": "box-border text-[18px] font-[700] leading-[24px] mb-[10px] mt-[10px]",
  "a": "bg-[#0000] box-border text-logo-green font-[500] underline hover:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor]",
  "strong": "box-border font-[700]"
};

export const LEGAL_BLOCK_CLASSES: BlockClasses = {
  "p": "legal-p mt-[0] mr-[0] mb-[14px] ml-[0] box-border text-[18px] leading-[1.3] max-[767px]:text-[16px]",
  "h2": "legal-h2 mt-[40px] mr-[0] mb-[12px] ml-[0] box-border text-[#24412f] text-[26px] font-[600] leading-[1.3]",
  "ul": "legal-ul mt-[0] mr-[0] mb-[16px] ml-[0] box-border text-[16px] leading-[26px] pl-[22px]",
  "li": "legal-li mt-[0] mr-[0] mb-[8px] ml-[0] box-border",
  "th": "legal-th legal-th py-[10px] px-[12px] [border:1px_solid_#dce7de] bg-[#f2f7f3] box-border text-[#24412f] font-[600] text-left align-top",
  "td": "legal-td legal-td py-[10px] px-[12px] [border:1px_solid_#dce7de] box-border text-[#2b3a31] align-top",
  "tableWrap": "legal-table-wrap mt-[16px] mr-[0] mb-[24px] ml-[0] box-border overflow-x-auto",
  "table": "legal-table legal-table border-collapse [border-spacing:0] box-border text-[15px] leading-[1.5] min-w-[760px] w-[100%]",
  "a": "legal-link bg-[#0000] box-border text-[#24412f] underline hover:[outline:0px_none_currentcolor] active:[outline:0px_none_currentcolor]",
  "strong": "box-border font-[700]"
};

export const FAQ_BLOCK_CLASSES: BlockClasses = {
  "p": "paragraph-small text-color-gray-600 box-border text-[20px] leading-[1.2] mb-[0] mt-[0] max-[767px]:text-[18px] max-[479px]:text-[16px]",
  "ul": "box-border gap-x-[8px] flex flex-col flex-nowrap text-[18px] leading-[26px] mb-[0] mt-[10px] pl-[30px] gap-y-[8px] max-[767px]:pl-[25px] max-[479px]:pl-[20px]",
  "li": "box-border",
  "strong": "box-border font-[700]",
  "em": "box-border"
};

function renderInline(nodes: InlineNode[], classes: BlockClasses): ReactNode {
  return nodes.map((node, i) => {
    if (typeof node === "string") return node;
    if ("br" in node) return <br key={i} />;
    if ("strong" in node)
      return (
        <strong key={i} className={node.className ?? classes.strong}>
          {renderInline(node.strong, classes)}
        </strong>
      );
    if ("em" in node)
      return (
        <em key={i} className={node.className ?? classes.em}>
          {renderInline(node.em, classes)}
        </em>
      );
    if ("a" in node)
      return (
        <a
          key={i}
          className={node.a.className ?? classes.a}
          href={node.a.href}
          target={node.a.target}
        >
          {renderInline(node.a.children, classes)}
        </a>
      );
    return (
      <span key={i} className={node.span.className}>
        {renderInline(node.span.children, classes)}
      </span>
    );
  });
}

function renderList(list: ListData, tag: "ul" | "ol", classes: BlockClasses, key: number) {
  const Tag = tag;
  return (
    <Tag key={key} className={list.className ?? classes[tag]} role={list.role}>
      {list.items.map((item, i) => (
        <li key={i} className={item.className ?? classes.li}>
          {item.blocks ? (
            <RichBlocks blocks={item.blocks} classes={classes} />
          ) : (
            renderInline(item.inline ?? [], classes)
          )}
        </li>
      ))}
    </Tag>
  );
}

export function RichBlocks({
  blocks,
  classes,
}: {
  blocks: Block[];
  classes: BlockClasses;
}) {
  return (
    <>
      {blocks.map((block, i) => {
        if ("ul" in block) return renderList(block.ul, "ul", classes, i);
        if ("ol" in block) return renderList(block.ol, "ol", classes, i);
        if ("div" in block)
          return (
            <div key={i} className={block.div.className}>
              <RichBlocks blocks={block.div.blocks} classes={classes} />
            </div>
          );
        if ("img" in block)
          return (
            <img
              key={i}
              alt={block.img.alt}
              className={block.img.className}
              loading="lazy"
              src={block.img.src}
            />
          );
        if ("table" in block)
          return (
            <div key={i} className={classes.tableWrap}>
              <table className={classes.table}>
                <thead>
                  <tr>
                    {block.table.head.map((cell, j) => (
                      <th key={j} className={classes.th}>
                        {renderInline(cell, classes)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.table.rows.map((row, j) => (
                    <tr key={j}>
                      {row.map((cell, k) => (
                        <td key={k} className={classes.td}>
                          {renderInline(cell, classes)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        const tag = (["p", "h1", "h2", "h3", "h4"] as const).find(
          (t) => t in block
        )!;
        const Tag = tag;
        const data = block as unknown as {
          className?: string;
          attrs?: Record<string, string>;
        } & Record<string, InlineNode[]>;
        return (
          <Tag
            key={i}
            className={data.className ?? classes[tag]}
            {...data.attrs}
          >
            {renderInline(data[tag], classes)}
          </Tag>
        );
      })}
    </>
  );
}

export function RichInline({
  nodes,
  classes,
}: {
  nodes: InlineNode[];
  classes: BlockClasses;
}) {
  return <>{renderInline(nodes, classes)}</>;
}
