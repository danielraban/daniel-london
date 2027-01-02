import Image from "next/image";

export function AlbumArt({
  src,
  alt,
  size = "md",
}: {
  src: string | null;
  alt: string;
  size?: "hud" | "sm" | "md";
}) {
  const box =
    size === "hud"
      ? "h-8 w-8 rounded"
      : size === "sm"
        ? "h-12 w-12 rounded-md"
        : "h-20 w-20 rounded-lg";
  const px = size === "hud" ? 32 : size === "sm" ? 48 : 80;

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-zinc-800 bg-zinc-900 ${box}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={`${px}px`}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[10px] text-zinc-400">
          N/A
        </div>
      )}
    </div>
  );
}

export function Equalizer({ playing }: { playing: boolean }) {
  return (
    <div className={`eq ${playing ? "eq-playing" : ""}`} aria-hidden="true">
      <span className="eq-bar" />
      <span className="eq-bar" />
      <span className="eq-bar" />
      <span className="eq-bar" />
      <span className="eq-bar" />
    </div>
  );
}
