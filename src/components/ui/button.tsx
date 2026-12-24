import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  primary: "bg-accent text-bg hover:bg-accent-hover",
  secondary: "border border-line bg-card text-ink hover:border-accent hover:bg-raised",
};

export const buttonClass = (variant: keyof typeof styles) =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[15px] font-medium transition-colors duration-200 ${styles[variant]}`;

interface Props {
  href: string;
  children: ReactNode;
  variant?: keyof typeof styles;
  download?: boolean;
}

export function ButtonLink({ href, children, variant = "primary", download }: Props) {
  const external = href.startsWith("http");
  if (download || external) {
    return (
      <a href={href} download={download} {...(external && { target: "_blank", rel: "noreferrer" })} className={buttonClass(variant)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant)}>
      {children}
    </Link>
  );
}
