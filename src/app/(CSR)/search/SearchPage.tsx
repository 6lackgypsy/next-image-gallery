"use client"

import { UnsplashImage } from "@/models/unsplash-image"
import { FormEvent, useState } from "react"
import { Alert, Button, Form, Image, Spinner } from "react-bootstrap"

import styles from "./searchPage.module.css"

const SearchPage = () => {
  const [searchResults, setSearchResults] = useState<UnsplashImage[] | null>(
    null
  )
  const [searchResultsLoading, setSearchResultsLoading] = useState(false)
  const [searchResultsLoadingIsError, setSearchResultsLoadingIsError] =
    useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.target as HTMLFormElement)
    const query = formData.get("query")?.toString().trim()

    if (query) {
      try {
        setSearchResults(null)
        setSearchResultsLoadingIsError(false)
        setSearchResultsLoading(true)

        const res = await fetch(`/api/search?query=${query}`)
        const images: UnsplashImage[] = await res.json()

        setSearchResults(images)
      } catch (error) {
        console.error(error)
        setSearchResultsLoadingIsError(true)
      } finally {
        setSearchResultsLoading(false)
      }
    }
  }

  return (
    <div>
      <Alert>
        This page fetches data <strong>client side</strong>. In order to not
        lead API credentials, the request is sent to a NextJS{" "}
        <strong>route handler</strong> that runs the server. This route handler
        then fetches data from the Unsplash API and returns it to the client.
      </Alert>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="search-input" className="mb-3">
          <Form.Label>Search Query</Form.Label>
          <Form.Control name="query" placeholder="E.g. cats, hotdogs, ..." />
        </Form.Group>
        <Button type="submit" disabled={searchResultsLoading} className="mb-3">
          Search
        </Button>
      </Form>
      <div className="d-flex flex-column align-items-center ">
        {searchResultsLoading && <Spinner animation="border" />}
        {searchResultsLoadingIsError && (
          <p>Something went wrong. Please try again.</p>
        )}
        {searchResults?.length === 0 && (
          <p>Nothing found. Try a different query.</p>
        )}
      </div>
      {searchResults && (
        <>
          {searchResults.map((image) => (
            <Image
              key={image.urls.raw}
              src={image.urls.raw}
              width={250}
              height={250}
              alt={image.description}
              className={styles.image}
            />
          ))}
        </>
      )}
    </div>
  )
}

export default SearchPage
