import React, { ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BackButton } from '@/components/ui/back-button';
import { ImageZoom } from '@/components/ui/image-zoom';
import BlogCodeBlock from './components/blogCodeBlock';

type HeadingProps = ComponentPropsWithoutRef<'h1'>;
type ParagraphProps = ComponentPropsWithoutRef<'p'>;
type ListProps = ComponentPropsWithoutRef<'ul'>;
type ListItemProps = ComponentPropsWithoutRef<'li'>;
type AnchorProps = ComponentPropsWithoutRef<'a'>;
type BlockquoteProps = ComponentPropsWithoutRef<'blockquote'>;

const components = {
  BackButton: ({ href, children }: { href?: string; children?: React.ReactNode }) => (
    <BackButton href={href}>{children}</BackButton>
  ),
  h1: (props: HeadingProps) => (
    <h1 className="typography-h1 pt-12 mb-0 text-foreground" {...props} />
  ),
  h2: (props: HeadingProps) => (
    <h2
      className="typography-h2 text-foreground mt-8 mb-3"
      {...props}
    />
  ),
  h3: (props: HeadingProps) => (
    <h3
      className="typography-h3 text-foreground mt-8 mb-3"
      {...props}
    />
  ),
  h4: (props: HeadingProps) => (
    <h4 className="typography-h4 text-foreground" {...props} />
  ),
  p: (props: ParagraphProps) => (
    <p className="typography-p text-primary/90" {...props} />
  ),
  ol: (props: ListProps) => (
    <ol
      className="typography-list-ordered text-primary/90"
      {...props}
    />
  ),
  ul: (props: ListProps) => (
    <ul
      className="typography-list text-primary/90"
      {...props}
    />
  ),
  li: (props: ListItemProps) => <li {...props} />,
  em: (props: ComponentPropsWithoutRef<'em'>) => (
    <em className="font-medium" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<'strong'>) => (
    <strong className="font-medium" {...props} />
  ),
  a: ({ href, children, ...props }: AnchorProps) => {
    if (href?.startsWith('/')) {
      return (
        <Button asChild variant="link" className="h-auto p-0 font-normal text-md">
          <Link href={href} {...props}>
            {children}
          </Link>
        </Button>
      );
    }
    if (href?.startsWith('#')) {
      return (
        <Button asChild variant="link" className="h-auto p-0 font-normal text-md">
          <a href={href} {...props}>
            {children}
          </a>
        </Button>
      );
    }
    return (
      <Button asChild variant="link" className="h-auto p-0 font-normal text-md">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          {...props}
        >
          {children}
        </a>
      </Button>
    );
  },
  code: ({ children, className, ...props }: ComponentPropsWithoutRef<'code'>) => {
    // Check if this is a code block (has language class) or inline code
    const isCodeBlock = className?.includes('language-');
    
    if (isCodeBlock) {
      // Extract language and filename from className
      // Handle both "language-javascript" and "language-javascript:filename.js" formats
      const languageMatch = className?.match(/language-(\w+)(?::(.+))?/);
      const language = languageMatch ? languageMatch[1] : 'text';
      const filename = languageMatch && languageMatch[2] ? languageMatch[2] : undefined;
      
      return (
        <BlogCodeBlock 
          language={language}
          filename={filename}
          content={children as string}
        />
      );
    }
    
    // For inline code, render as a badge component
    return <Badge variant="secondary" asChild className="rounded px-1.5 py-0.5 text-sm font-mono" {...props}>{children}</Badge>;
  },
  Table: ({ data }: { data: { headers: string[]; rows: string[][] } }) => (
    <Table>
      <TableHeader>
        <TableRow>
          {data.headers.map((header, index) => (
            <TableHead key={index}>{header}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.rows.map((row, index) => (
          <TableRow key={index}>
            {row.map((cell, cellIndex) => (
              <TableCell key={cellIndex}>{cell}</TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
  blockquote: (props: BlockquoteProps) => (
    <blockquote
      className="typography-blockquote text-primary/90 border-border"
      {...props}
    />
  ),
  img: ({ src, alt, ...props }: ComponentPropsWithoutRef<'img'>) => (
    <ImageZoom className='w-[120%] ml-[-10%]'>
      <img
        src={src || ''}
        alt={alt || ''}
        className="rounded-lg max-w-full h-auto"
        {...props}
      />
    </ImageZoom>
  ),
};

declare global {
  type MDXProvidedComponents = typeof components;
}

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}
