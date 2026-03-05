import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";

type PostImageCoverProps = {
  linkProps: ComponentProps<typeof Link>;
  imageProps: ComponentProps<typeof Image>;
};

export function PostImageCover({ linkProps, imageProps }: PostImageCoverProps) {
  return (
    <Link
      {...linkProps}
      className={`w-full h-full overflow-hidden rounded-xl ${linkProps.className}`}
    >
      <Image
        {...imageProps}
        className={`w-full h-full group-hover:scale-105 transition-all object-cover object-center ${imageProps.className}`}
        alt={imageProps.alt}
      />
    </Link>
  );
}
