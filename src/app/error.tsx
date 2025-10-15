"use client"

import { Button } from "react-bootstrap"

interface ErrorPageProps {
  error: Error
  reset: () => void
}

const error = ({ error, reset }: ErrorPageProps) => {
  return (
    <div>
      <h1>Error</h1>
      <p>Something went wrong, {error.message}</p>
      <Button onClick={reset}></Button>
    </div>
  )
}

export default error
