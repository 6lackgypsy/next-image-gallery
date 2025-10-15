import { Alert } from "@/app/components/Bootstrap"

const Home = () => {
  return (
    <div>
      <Alert>
        <p>
          This is a simple project to showcase and learn the new{" "}
          <strong>Next</strong>
        </p>
        <ul>
          <li>Static and dynamic server-side rendering</li>
          <li>Incremental static regeneration</li>
          <li>Client-side rendering</li>
          <li>Route handlers (API endpoints)</li>
          <li>Meta-data API</li>
          <li>And more...</li>
        </ul>
        <p className="mb-0">
          Every page uses a different approach to{" "}
          <strong>fetching and caching data</strong>. Click the links in the
          Navbar to try them out.
        </p>
      </Alert>
    </div>
  )
}

export default Home
