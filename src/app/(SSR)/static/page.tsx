import { UnsplashImage } from "@/models/unsplash-image"
import { default as Image } from "next/image"
import Link from "next/link"

import { Alert } from "@/app/components/Bootstrap"

export const metadata = {
  title: "Static Fetching - Image Gallery"
}

const StaticPage = async () => {
  const res = await fetch(
    `https://api.unsplash.com/photos/random?client_id=${process.env.UNSPLASH_ACCESS_KEY}`
  )
  const image: UnsplashImage = await res.json()

  const width = Math.min(500, image.width)
  const height = (width / image.width) * image.height

  return (
    <div className="d-flex flex-column align-items-center">
      <Alert>
        This page <strong>fetches and caches at build time</strong> Even though
        the Unsplash API always returns a new image, we see the same image after
        refreshing the page until we compile the project again
      </Alert>
      <Image
        src={image.urls.raw}
        width={width}
        height={height}
        alt={image.description ?? "Unsplash image"}
        className="rounded shadow mw-100 h-100"
      />
      by{" "}
      <Link href={`/users/${image.user.username}`}>{image.user.username}</Link>
    </div>
  )
}

export default StaticPage
