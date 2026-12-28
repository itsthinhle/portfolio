export default function Text({
  as,
  className,
  children,
  ...props
}) {
  const Component = as || "p";

  return (
    <Component
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}