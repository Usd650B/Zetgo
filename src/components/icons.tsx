export const Logo = (props: React.HTMLAttributes<HTMLDivElement>) => (
    <div
      className="font-headline font-bold text-2xl tracking-tighter"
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
  
