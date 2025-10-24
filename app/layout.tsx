import './globals.css';
import type { Metadata } from 'next';
import { STIX_Two_Text } from 'next/font/google';
import { Button } from '@/components/ui/button';
import { ThemeProvider } from '@/components/theme-provider';
import { ThemeToggle } from '@/components/theme-toggle';

const stixTwoText = STIX_Two_Text({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700']
});

export const metadata: Metadata = {
  metadataBase: new URL('https://your-site.netlify.app'),
  alternates: {
    canonical: '/'
  },
  title: {
    default: 'Florian Heysen',
    template: '%s | Florian Heysen'
  },
  description: 'TypeScript developer based in Paris, France. Product Specialist at Framer.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${stixTwoText.className}`} suppressHydrationWarning>
      <body className="antialiased tracking-tight">
        <ThemeProvider defaultTheme="system" storageKey="blog-theme">
          <div className="min-h-screen flex flex-col justify-between pt-0 md:pt-8 p-8 bg-background text-foreground">
            <main className="max-w-[750px] mx-auto w-full space-y-6">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

function Footer() {
  const links = [
    { name: '@florianheysen', url: 'https://x.com/florianheysen' },
    { name: 'linkedin', url: 'https://www.linkedin.com/in/florianheysen' },
    { name: 'github', url: 'https://github.com/florianheysen' }
  ];

  return (
    <footer className="mt-12 text-center">
      <div className="flex justify-center items-center space-x-4 tracking-tight">
        {links.map((link) => (
          <Button
            key={link.name}
            asChild
            variant="link"
            className="h-auto p-0 font-normal text-muted-foreground hover:text-primary transition-colors duration-200 text-lg"
          >
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.name}
            </a>
          </Button>
        ))}
        <ThemeToggle />
      </div>
    </footer>
  );
}
