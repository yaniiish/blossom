import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "navlink";

const base =
  "inline-flex items-center justify-center gap-2 font-body font-bold leading-none transition-all duration-200 ease-smooth focus-visible:outline-2 focus-visible:outline-pine focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  primary:
    "rounded-pill bg-terracotta px-7 py-3.5 text-base text-off-white shadow-card hover:bg-terracotta-deep hover:-translate-y-0.5 hover:shadow-cta-hover active:translate-y-0",
  secondary:
    "rounded-pill border-[1.5px] border-pine bg-transparent px-7 py-3.5 text-base text-pine hover:bg-pine/10",
  navlink:
    "nav-underline rounded-none px-0 py-1 font-medium text-pine hover:text-terracotta",
};

type CommonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & { href: string };

/**
 * Bouton polymorphe : rend un <a> si `href` est fourni, sinon un <button>.
 * Variantes alignees sur DESIGN.md §4.
 */
export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = "primary", className = "", children, ...rest } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
