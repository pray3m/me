"use client"
import { clsx } from "cn"
import NextImage, { type ImageProps as NextImageProps } from "next/image"
import React from "react"

type ImageProps = {
  rounded?: string
} & NextImageProps

const Image = (props: ImageProps) => {
  const { alt, src, className, rounded, preload, loading, quality, ...rest } =
    props

  const [isLoading, setLoading] = React.useState(!preload)

  return (
    <div
      className={clsx(
        "overflow-hidden",
        rest.fill ? "relative size-full" : "",
        isLoading ? "bg-muted animate-pulse" : "",
        rounded
      )}
    >
      <NextImage
        className={clsx(
          "transition-opacity duration-500 ease-out",
          isLoading ? "opacity-0" : "opacity-100",
          rounded,
          className
        )}
        src={src}
        alt={alt}
        preload={preload}
        loading={preload ? undefined : (loading ?? "lazy")}
        quality={quality ?? 75}
        onLoad={() => setLoading(false)}
        {...rest}
      />
    </div>
  )
}
export default Image
