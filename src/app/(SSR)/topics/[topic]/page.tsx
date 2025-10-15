import Image from "next/image"

import { Alert } from "@/app/components/Bootstrap"
import { UnsplashImage } from "@/models/unsplash-image"
import { Metadata } from "next"
import styles from "./page.module.css"

interface TopicPageProps {
  params: { topic: string }
  // searchParams: { [key: string]: string | string[] | undefined }
}

export const generateMetadata = ({
  params: { topic }
}: TopicPageProps): Metadata => ({ title: `${topic} - Image Gallery` })

// export const revalidate = 0

// We have a function to export for generating data ahead using specified params in the url
export const generateStaticParams = async () => {
  return ["health", "fitness", "coding"].map((topic) => ({ topic }))
}

// We a value for determining if we want to restrict the static params to just the ones listed in the getStaticProps function
// export const dynamicParams = false

const TopicPage = async ({ params: { topic } }: TopicPageProps) => {
  const res = await fetch(
    `https://api.unsplash.com/photos/random?query=${topic}&count=30&client_id=${process.env.UNSPLASH_ACCESS_KEY}`
  )
  const images: UnsplashImage[] = await res.json()

  return (
    <div>
      <Alert>
        This page uses <strong>generateStaticParams</strong> to render anc cache
        static pages at build time, even though the URL has a dynamic parameter.
        Pages that are not included in generateStaticParams will be fetched and
        rendered on first access and then cached for subsequent requests (this
        can as well be disabled).
      </Alert>
      <h2>Showing images for {topic}</h2>
      {images.map((image) => (
        <Image
          key={image.urls.raw}
          src={image.urls.raw}
          width={250}
          height={250}
          alt={image.description ?? "Unsplash image"}
          className={styles.image}
        />
      ))}
    </div>
  )
}

export default TopicPage
