import { cloneElement, isValidElement, type ReactElement } from "react";
import type { Components } from "react-markdown";

const LANGUAGE_CLASS_RE = /(?:^|\s)(?:language-|lang-|hljs)/;

export const markdownComponents: Components = {
  pre({ node: _node, children, ...props }) {
    if (isValidElement<{ className?: string }>(children)) {
      const existing = children.props.className || "";
      if (!LANGUAGE_CLASS_RE.test(existing)) {
        const nextClassName = existing ? `${existing} language-text` : "language-text";
        return (
          <pre {...props}>
            {cloneElement(children as ReactElement<{ className?: string }>, { className: nextClassName })}
          </pre>
        );
      }
    }
    return <pre {...props}>{children}</pre>;
  },
};
