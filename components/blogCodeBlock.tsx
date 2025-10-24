'use client';

import type { BundledLanguage } from '@/components/ui/code-block';
import {
  CodeBlock,
  CodeBlockBody,
  CodeBlockContent,
  CodeBlockFilename,
  CodeBlockFiles,
  CodeBlockHeader,
  CodeBlockItem,
  CodeBlockSelect,
  CodeBlockSelectContent,
  CodeBlockSelectItem,
  CodeBlockSelectTrigger,
  CodeBlockSelectValue,
} from '@/components/ui/code-block';
import { useState } from 'react';
import { CheckIcon, CopyIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface BlogCodeBlockProps {
  filename?: string;
  fileType?: string;
  content?: string;
  language?: string;
}

const BlogCodeBlock = ({ filename, fileType, content, language }: BlogCodeBlockProps) => {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  // Map common language aliases to Shiki-supported languages
  const languageMap: Record<string, string> = {
    'js': 'javascript',
    'ts': 'typescript',
    'jsx': 'tsx',
    'py': 'python',
    'sh': 'bash',
    'shell': 'bash',
    'yml': 'yaml',
    'md': 'markdown',
    'json': 'json',
    'html': 'html',
    'css': 'css',
    'scss': 'scss',
    'sass': 'sass',
    'less': 'less',
    'xml': 'xml',
    'sql': 'sql',
    'php': 'php',
    'rb': 'ruby',
    'go': 'go',
    'rs': 'rust',
    'cpp': 'cpp',
    'c': 'c',
    'java': 'java',
    'kt': 'kotlin',
    'swift': 'swift',
    'dart': 'dart',
    'r': 'r',
    'lua': 'lua',
    'vim': 'vim',
    'dockerfile': 'dockerfile',
    'docker': 'dockerfile',
  };

  // Normalize the language to a Shiki-supported language
  const normalizedLanguage = languageMap[language || ''] || language || fileType || 'text';
  
  // Create code data from props
  const code = [
    {
      language: normalizedLanguage,
      filename: filename || 'code',
      code: (content || '').trimEnd(), // Remove trailing whitespace and empty lines
    },
  ];

  const defaultLanguage = code[0].language;
  const [activeLanguage, setActiveLanguage] = useState(defaultLanguage);
  
  // Check if there's only one line of code
  const hasOnlyOneLine = (content || '').trim().split('\n').length <= 1;

  return (
    <CodeBlock data={code} value={activeLanguage} onValueChange={setActiveLanguage}>
      <CodeBlockHeader>
        <CodeBlockFiles>
          {(item) => (
            <CodeBlockFilename key={item.language} value={item.language}>
              {item.filename}
            </CodeBlockFilename>
          )}
        </CodeBlockFiles>
        {code.length > 1 && (
          <CodeBlockSelect>
            <CodeBlockSelectTrigger>
              <CodeBlockSelectValue />
            </CodeBlockSelectTrigger>
            <CodeBlockSelectContent>
              {(item) => (
                <CodeBlockSelectItem key={item.language} value={item.language}>
                  {item.language}
                </CodeBlockSelectItem>
              )}
            </CodeBlockSelectContent>
          </CodeBlockSelect>
        )}
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="disabled:opacity-100 relative size-6 cursor-pointer"
                onClick={handleCopy}
                aria-label={copied ? "Copied" : "Copy to clipboard"}
                disabled={copied}
              >
                <div
                  className={cn(
                    "transition-all",
                    copied ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  )}
                >
                  <CheckIcon
                    className="stroke-emerald-500"
                    size={16}
                    aria-hidden="true"
                  />
                </div>
                <div
                  className={cn(
                    "absolute inset-0 flex items-center justify-center transition-all",
                    copied ? "scale-0 opacity-0" : "scale-100 opacity-100"
                  )}
                >
                  <CopyIcon opacity={0.5} size={16} aria-hidden="true" />
                </div>
              </Button>
            </TooltipTrigger>
            <TooltipContent className="px-2 py-1 text-xs">
              Click to copy
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </CodeBlockHeader>
        <CodeBlockBody>
          {(item) => (
            <CodeBlockItem key={item.language} value={item.language} lineNumbers={!hasOnlyOneLine}>
              <CodeBlockContent 
                language={item.language as BundledLanguage}
                syntaxHighlighting={true}
              >
                {item.code}
              </CodeBlockContent>
            </CodeBlockItem>
          )}
        </CodeBlockBody>
    </CodeBlock>
  );
};

export default BlogCodeBlock;