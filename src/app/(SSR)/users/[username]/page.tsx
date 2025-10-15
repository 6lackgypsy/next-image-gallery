import { Alert } from "@/app/components/Bootstrap"
import { UnsplashUser } from "@/models/unsplash-user"
import { Metadata } from "next"
import { notFound } from "next/navigation"

interface UserPageProps {
  params: { username: string }
}

const getUser = async (username: string): Promise<UnsplashUser> => {
  const res = await fetch(
    `https://api.unsplash.com/users/${username}&client_id=${process.env.UNSPLASH_ACCESS_KEY}`
  )

  if (res.status === 404) notFound()

  return await res.json()
}

// const getUserCached = cache(getUser) - Use cache if not using native fetch

export const generateMetadata = async ({
  params: { username }
}: UserPageProps): Promise<Metadata> => {
  const user = await getUser(username)

  return {
    title:
      [user.first_name, user.last_name].filter(Boolean).join("") ||
      user.username + " - NextJS 13.4 Image Gallery"
  }
}

const UserPage = async ({ params: { username } }: UserPageProps) => {
  const user = await getUser(username)

  return (
    <div>
      <Alert>
        This profile page uses <strong>generateMetadata</strong> to set the{" "}
        <strong>page title</strong> dynamically from the API response.
      </Alert>
      <h1>{user.username}</h1>
      <p>First Name: {user.first_name}</p>
      <p>Last Name: {user.last_name}</p>
      <a href={`https://unsplash.com/${user.username}`}>Usplash Profile</a>
    </div>
  )
}

export default UserPage
