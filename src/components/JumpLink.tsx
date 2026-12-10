"use client";

// A link that scrolls the page's scene film to the scene with the given id.
export default function JumpLink({ to, children, className }: { to: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent("film-jump", { detail: to }));
      }}
    >
      {children}
    </a>
  );
}
