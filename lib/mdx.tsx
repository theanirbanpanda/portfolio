import type { ComponentType, ReactNode } from "react";
import { compile, run } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import * as runtime from "react/jsx-runtime";

type MDXComponents = Record<string, ComponentType<Record<string, unknown>>>;

type AnchorProps = { href?: string; children?: ReactNode };

function isExternal(href?: string) {
  return Boolean(href && /^https?:\/\//.test(href));
}

const components: MDXComponents = {
  h2: (props) => (
    <h2
      {...props}
      className="mt-14 scroll-mt-28 border-t border-ink/12 pt-7 font-display text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink first:mt-0"
    />
  ),
  h3: (props) => (
    <h3
      {...props}
      className="mt-9 font-display text-xl font-bold leading-tight tracking-[-0.02em] text-ink md:text-2xl"
    />
  ),
  p: (props) => (
    <p
      {...props}
      className="mt-5 text-[1.0625rem] leading-[1.78] text-ink/75 md:text-[1.09rem]"
    />
  ),
  ul: (props) => (
    <ul {...props} className="mt-5 space-y-2.5 pl-0" />
  ),
  ol: (props) => (
    <ol {...props} className="mt-5 list-decimal space-y-2.5 pl-5 marker:font-mono marker:text-sm marker:text-cobalt" />
  ),
  li: (props) => (
    <li
      {...props}
      className="relative pl-5 text-[1.0625rem] leading-[1.72] text-ink/75 before:absolute before:left-0 before:top-[0.72em] before:h-[5px] before:w-[5px] before:bg-cobalt [ol_&]:pl-0 [ol_&]:before:hidden"
    />
  ),
  strong: (props) => <strong {...props} className="font-semibold text-ink" />,
  em: (props) => <em {...props} className="italic" />,
  a: ({ href, children, ...rest }: AnchorProps & Record<string, unknown>) => (
    <a
      href={href}
      {...rest}
      target={isExternal(href) ? "_blank" : undefined}
      rel={isExternal(href) ? "noreferrer noopener" : undefined}
      className="font-medium text-cobalt underline decoration-cobalt/35 decoration-1 underline-offset-[3px] transition-colors hover:decoration-cobalt"
    >
      {children}
    </a>
  ),
  blockquote: (props) => (
    <blockquote
      {...props}
      className="my-9 border-l-2 border-lime bg-surface py-6 pl-6 pr-6 font-display text-[1.35rem] font-medium leading-[1.35] tracking-[-0.015em] text-ink md:pl-8 md:text-[1.55rem] [&>p]:m-0 [&>p]:text-inherit [&>p]:leading-[inherit] [&>p]:font-[inherit] [&>p]:tracking-[inherit]"
    />
  ),
  hr: (props) => <hr {...props} className="my-12 border-ink/12" />,
  table: (props) => (
    <div className="my-8 overflow-x-auto border border-ink/12 bg-surface">
      <table {...props} className="w-full border-collapse text-left text-sm md:text-[0.95rem]" />
    </div>
  ),
  thead: (props) => <thead {...props} className="border-b border-ink/15 bg-surface-2" />,
  th: (props) => (
    <th
      {...props}
      className="px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-cobalt"
    />
  ),
  td: (props) => (
    <td
      {...props}
      className="border-t border-ink/10 px-4 py-3 align-top leading-relaxed text-ink/70 first:font-medium first:text-ink"
    />
  ),
  code: (props) => (
    <code
      {...props}
      className="border border-ink/12 bg-surface px-1.5 py-0.5 font-mono text-[0.88em] text-lime"
    />
  ),
};

type MDXContent = ComponentType<{
  components?: MDXComponents;
}>;

export async function Mdx({ source }: { source: string }) {
  const compiled = await compile(source, {
    outputFormat: "function-body",
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  });
  const mod = await run(compiled, { ...runtime });
  const Content = mod.default as MDXContent;
  return <Content components={components} />;
}
