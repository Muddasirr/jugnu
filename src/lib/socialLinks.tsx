import React from "react";
import { Instagram, Facebook, Youtube, Linkedin } from "lucide-react";

type IconProps = { className?: string };

const XIcon: React.FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

/** The Jugnu Project newsletter is published on LinkedIn */
export const NEWSLETTER_URL =
  "https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7218865597005053952";

export const socialLinks: { label: string; href: string; Icon: React.FC<IconProps>; filled?: boolean }[] = [
  { label: "Instagram", href: "https://www.instagram.com/thejugnuproject", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/@thejugnuproject", Icon: Facebook, filled: true },
  { label: "YouTube", href: "https://www.youtube.com/@thejugnuproject", Icon: Youtube },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/thejugnuproject", Icon: Linkedin, filled: true },
  { label: "Twitter", href: "https://twitter.com/@thejugnuproject", Icon: XIcon },
];
