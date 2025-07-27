import { Fragment } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkSuperSub from "remark-supersub";

type MarkdownProps = {
  content: string;
};

export function Markdown({ content }: MarkdownProps) {
  return (
    <Fragment>
      <div className="prose">
        <ReactMarkdown
          remarkPlugins={[
            [remarkGfm, { singleTilde: false }],
            remarkMath,
            remarkSuperSub,
          ]}
        >
          {content}
        </ReactMarkdown>
      </div>
    </Fragment>
  );
}
