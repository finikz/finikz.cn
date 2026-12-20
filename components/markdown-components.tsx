import { cloneElement, isValidElement, type ComponentPropsWithoutRef, type ReactElement } from "react";
import type { Components } from "react-markdown";

const LANGUAGE_CLASS_RE = /(?:^|\s)(?:language-|lang-|hljs)/;

export const markdownComponents: Components = {
  pre({ children, ...props }: ComponentPropsWithoutRef<"pre">) {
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
  code({ className, children, ...props }: ComponentPropsWithoutRef<"code">) {
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  },
};
