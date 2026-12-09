import { useReveal } from "../../hooks/useReveal";

export default function Reveal({
  as: Tag = "div",
  variant = "",
  className = "",
  children,
  ...rest
}) {
  const ref = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${variant ? `reveal--${variant}` : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
