import type { SVGProps } from "react";

export function CloudCube(props: SVGProps<SVGSVGElement>) {
  return (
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
      <path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9" />
      <path d="M12 13v10" />
      <path d="m4.2 10.2 8.4 4.2 7.6-4.2" />
      <path d="M4.2 18.2 12.6 22l8.4-4.2" />
    </svg>
  );
}
