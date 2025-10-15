"use client"

import { default as Link } from "next/link"
import { usePathname } from "next/navigation"
import {
  Navbar as BNavbar,
  Container,
  Nav,
  NavDropdown,
  NavLink
} from "react-bootstrap"

const Navbar = () => {
  const pathname = usePathname()

  return (
    <BNavbar
      bg="primary"
      variant="dark"
      sticky="top"
      expand="sm"
      collapseOnSelect
    >
      <Container>
        <BNavbar.Brand as={Link} href="/">
          NextJS Image Gallery
        </BNavbar.Brand>
        <BNavbar.Toggle aria-controls="main-navbar" />
        <BNavbar.Collapse id="main-navbar">
          <Nav>
            <Nav.Link as={Link} href="/static" active={pathname === "/hello"}>
              Static
            </Nav.Link>
            <Nav.Link
              as={Link}
              href="/dynamic"
              active={pathname === "/dynamic"}
            >
              Dynamic
            </Nav.Link>
            <Nav.Link as={Link} href="/isr" active={pathname === "/isr"}>
              ISR
            </Nav.Link>
            <NavDropdown title="Topics" id="topics-dropdown">
              <NavDropdown.Item as={Link} href="/topics/health">
                Health
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} href="/topics/fitness">
                Fitness
              </NavDropdown.Item>
              <NavDropdown.Item as={Link} href="/topics/coding">
                Coding
              </NavDropdown.Item>
            </NavDropdown>
            <NavLink as={Link} href="/search" active={pathname === "/search"}>
              Search
            </NavLink>
          </Nav>
        </BNavbar.Collapse>
      </Container>
    </BNavbar>
  )
}

export default Navbar
