import Image from 'next/image';
import { ReactNode } from 'react';

type HeadingProps = {
  children: ReactNode;
};

const MDXComponents = {
  h1: ({ children }: HeadingProps) => (
    <h1 className="text-4xl font-light mb-8 text-black border-b border-black pb-3">{children}</h1>
  ),
  h2: ({ children }: HeadingProps) => (
    <h2 className="text-2xl font-medium mb-6 mt-12 text-black border-b border-black pb-2">
      {children}
    </h2>
  ),
  h3: ({ children }: HeadingProps) => (
    <h3 className="text-lg font-medium mb-4 mt-8 text-black">{children}</h3>
  ),
  p: ({ children }: { children: ReactNode }) => (
    <p className="mb-4 text-black/80 leading-relaxed">{children}</p>
  ),
  strong: ({ children }: { children: ReactNode }) => (
    <strong className="font-medium text-black">{children}</strong>
  ),
  img: ({ src, alt }: { src?: string; alt?: string }) => {
    if (!src) return null;
    return (
      <figure className="my-8 border border-black">
        <img
          src={src}
          alt={alt || ''}
          className="w-full h-auto"
          loading="lazy"
        />
        {alt && (
          <figcaption className="px-4 py-3 text-xs text-black/60 border-t border-black/10 bg-black/[0.02]">
            {alt}
          </figcaption>
        )}
      </figure>
    );
  },
  ul: ({ children }: { children: ReactNode }) => (
    <ul className="list-disc list-inside mb-4 space-y-1">{children}</ul>
  ),
  ol: ({ children }: { children: ReactNode }) => (
    <ol className="list-decimal list-inside mb-4 space-y-1">{children}</ol>
  ),
  li: ({ children }: { children: ReactNode }) => (
    <li className="text-black/80 text-sm">{children}</li>
  ),
  blockquote: ({ children }: { children: ReactNode }) => (
    <blockquote className="border-l-2 border-black pl-4 py-2 mb-4 italic text-black/60">
      {children}
    </blockquote>
  ),
  em: ({ children }: { children: ReactNode }) => (
    <em className="italic text-black/70 text-sm">{children}</em>
  ),
};

export default MDXComponents;
