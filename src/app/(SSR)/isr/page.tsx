import { UnsplashImage } from "@/models/unsplash-image"
import { default as Image } from "next/image"
import Link from "next/link"

import { Alert } from "@/app/components/Bootstrap"

export const metadata = {
  title: "Incremental Static Regeneration - Image Gallery"
}

// export const revalidate = 15 // For the whole page. We can set up caching for the specific fetch site for a more fine-grain control

const ISRPage = async () => {
  const res = await fetch(
    `https://api.unsplash.com/photos/random?client_id=${process.env.UNSPLASH_ACCESS_KEY}`,
    {
      next: { revalidate: 15 } // Next enhances the fetch with its own configuration
    }
  )
  const image: UnsplashImage = await res.json()

  const width = Math.min(500, image.width)
  const height = (width / image.width) * image.height

  return (
    <div className="d-flex flex-column align-items-center">
      <Alert>
        This page uses <strong> Incremental Static Regeneration </strong>. A new
        image is fetches every 15 seconds (after refreshing the page) and then
        served from the cache during that duration.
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

export default ISRPage
