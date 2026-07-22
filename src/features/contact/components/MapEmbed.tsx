export function MapEmbed({ src }: { src: string }) {
  return (
    <div className="border-border/60 aspect-video w-full overflow-hidden rounded-2xl border">
      <iframe
        src={src}
        title="Konum"
        className="size-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  )
}
