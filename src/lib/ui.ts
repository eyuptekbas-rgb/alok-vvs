type ButtonVariant = "primary" | "secondary" | "pill" | "soft";
type ButtonSize = "sm" | "md" | "lg";

export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md"
): string {
  const base =
    "inline-flex items-center justify-center font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2";

  const sizes: Record<ButtonSize, string> = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl",
    lg: "px-8 py-4 text-lg rounded-xl",
  };

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-sky-600 text-white hover:bg-sky-700 active:bg-sky-800 shadow-sm",
    secondary:
      "bg-white text-sky-700 border-2 border-sky-200 hover:border-sky-300 hover:bg-sky-50 active:bg-sky-100",
    pill: "bg-sky-600 text-white hover:bg-sky-700 active:bg-sky-800 rounded-full shadow-sm",
    soft: "bg-sky-50 text-sky-700 hover:bg-sky-100 active:bg-sky-200",
  };

  return `${base} ${sizes[size]} ${variants[variant]}`;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
