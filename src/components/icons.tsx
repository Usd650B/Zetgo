import { cn } from '@/lib/utils';

export const Logo = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      'font-headline text-4xl font-black tracking-tight text-transparent bg-gradient-to-r from-[#5b2dee] via-[#7b5cff] to-[#f43f5e] bg-clip-text drop-shadow-[0_2px_6px_rgba(91,45,238,0.25)]',
      className,
    )}
    {...props}
  >
    Zetgo
  </div>
);

export const StripeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <rect width="40" height="40" rx="8" fill="#F0F2F4" />
    <path
      d="M27.05 13.14C26.68 12.77 26.17 12.56 25.59 12.56C24.77 12.56 24.12 12.87 23.63 13.48C23.14 14.1 23.02 14.92 23.26 15.93L23.83 18.25H20.72L20.15 15.93C19.91 14.92 19.79 14.1 19.3 13.48C18.81 12.87 18.16 12.56 17.34 12.56C16.76 12.56 16.25 12.77 15.88 13.14C15.52 13.51 15.34 14.01 15.34 14.65C15.34 15.22 15.48 15.7 15.77 16.08L21.43 24.37H18.7L18.42 23.17H12.92V27H21.72C22.36 27 22.87 26.8 23.23 26.43C23.6 26.06 23.78 25.56 23.78 24.92C23.78 24.35 23.64 23.87 23.35 23.49L17.7 15.2H20.36L20.64 16.4H26.14V15.2C26.14 14.54 26.33 14 26.71 13.57C26.83 13.43 26.96 13.32 27.1 13.24L27.05 13.14Z"
      fill="#635BFF"
    />
  </svg>
);

export const Rocket = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.3.05-3.11.66-1.76 1.06-3.79 1.2-6.09C10.61 2.61 14.94 1 18.5 1c.58 0 .96.08 1.29.2.33.12.52.28.63.48.11.2.13.44.09.76-.05.4-.1.85-.2 1.35-.38 1.73-1.2 3.52-2.52 5.1-1.63 1.95-3.9 3.6-6.6 5.16-1.27.71-2.43 1.18-3.48 1.3A2.32 2.32 0 0 1 4.5 16.5z" />
    <path d="m12 15-3-3" />
    <path d="M17 14s.5-1 2-3c1.5-2 2.86-4.33 3-6" />
    <path d="M19.5 17.5c-1.5-1.26-2-5-2-5s3.74.5 5 2c.71.84.7 2.3.05 3.11-.66 1.76-1.06 3.79-1.2 6.09-.14 2.48-4.47 4-8.02 4-5.8 0-8.5-3.47-8.5-7.56 0-2.45 1-4.25 1.5-5.5" />
  </svg>
);