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
      className="mt-12 scroll-mt-28 border-t border-ink/10 pt-8 text-2xl font-semibold leading-tight text-ink first:mt-0 first:border-t-0 first:pt-0"
    />
  ),
  h3: (props) => (
    <h3
      {...props}
      className="mt-8 text-xl font-semibold leading-tight text-ink"
    />
  ),
  p: (props) => (
    <p
      {...props}
      className="mt-4 text-base leading-8 text-ink/80 md:text-[1.05rem]"
    />
  ),
  ul: (props) => (
    <ul {...props} className="mt-4 space-y-3 pl-0" />
  ),
  ol: (props) => (
    <ol {...props} className="mt-4 list-decimal space-y-3 pl-5 marker:text-sm marker:font-medium marker:text-cobalt" />
  ),
  li: (props) => (
    <li
      {...props}
      className="relative pl-5 text-base leading-8 text-ink/80 before:absolute before:left-0 before:top-[0.95em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-cobalt [ol_&]:pl-0 [ol_&]:before:hidden"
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
      className="font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink hover:text-cobalt"
    >
      {children}
    </a>
  ),
  blockquote: (props) => (
    <blockquote
      {...props}
      className="my-8 rounded-xl border-l-4 border-cobalt bg-surface px-5 py-4 text-lg font-medium leading-relaxed text-ink shadow-sm [&>p]:m-0 [&>p]:text-inherit [&>p]:leading-[inherit] [&>p]:font-[inherit]"
    />
  ),
  hr: (props) => <hr {...props} className="my-10 border-ink/10" />,
  table: (props) => (
    <div className="my-8 overflow-x-auto rounded-xl border border-ink/10 bg-surface shadow-sm">
      <table {...props} className="w-full border-collapse text-left text-sm md:text-[0.95rem]" />
    </div>
  ),
  thead: (props) => <thead {...props} className="border-b border-ink/10 bg-surface-2" />,
  th: (props) => (
    <th
      {...props}
      className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-cobalt"
    />
  ),
  td: (props) => (
    <td
      {...props}
      className="border-t border-ink/10 px-4 py-3 align-top leading-relaxed text-ink/75 first:font-medium first:text-ink"
    />
  ),
  code: (props) => (
    <code
      {...props}
      className="rounded-md border border-ink/10 bg-surface px-1.5 py-0.5 text-[0.88em] text-cobalt"
    />
  ),
  PrototypeEmbed: (props) => {
    const src = typeof props.src === "string" ? props.src.trim() : "";
    const title =
      typeof props.title === "string" ? props.title : "Interactive prototype";
    if (!src) {
      return (
        <div className="my-8 rounded-xl border border-dashed border-ink/20 bg-surface p-6 text-center shadow-sm">
          <p className="text-sm font-semibold text-ink">
            Clickable prototype embed slot
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            Pass the prototype URL as <code>src</code> on this block to render
            the live iframe here.
          </p>
        </div>
      );
    }
    return (
      <div className="my-8 overflow-hidden rounded-xl border border-ink/10 bg-surface shadow-sm">
        <div className="flex items-center justify-between gap-3 border-b border-ink/10 bg-surface-2 px-4 py-2.5 text-xs text-muted">
          <span className="truncate">{title}</span>
          <a
            href={src}
            target="_blank"
            rel="noreferrer noopener"
            className="shrink-0 font-medium text-ink underline underline-offset-4 hover:text-cobalt"
          >
            Open in new tab
          </a>
        </div>
        <iframe
          src={src}
          title={title}
          loading="lazy"
          className="h-[560px] w-full border-0 bg-white"
        />
      </div>
    );
  },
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
