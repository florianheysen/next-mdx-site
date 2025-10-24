'use client';

import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface BackButtonProps {
  href?: string;
  children?: React.ReactNode;
}

export function BackButton({ href, children }: BackButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    if (href) {
      router.push(href);
    } else {
      router.back();
    }
  };

  return (
    <Button
      variant="link"
      size="sm"
      onClick={handleClick}
      className="-mt-2 text-muted-foreground hover:text-primary transition-colors duration-200"
    >
      <ArrowLeft className="w-4 h-4 mr-1" />
      {children || 'Back'}
    </Button>
  );
}
