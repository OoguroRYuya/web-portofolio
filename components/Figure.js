import Image from "next/image";

export default function Figure({ n, image, sizes = "(min-width: 60rem) 60vw, 100vw", priority }) {
  return (
    <figure className="fig">
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} priority={priority} />
      <figcaption>{`FIG. ${n} — ${image.caption}`}</figcaption>
    </figure>
  );
}
