import {Button, Container, Navbar} from "react-bootstrap";
import {Link} from "@tanstack/react-router";

export default function TopNavBar(){
    return(
        <Navbar bg="dark" data-bs-theme="dark" sticky="top">
            <Container>
                <Link to ="/" style={{textDecoration:'none'}}>
                    <Navbar.Brand>Audio Shop</Navbar.Brand>
                </Link>

                <Navbar.Toggle />
                <Navbar.Collapse className="justify-content-end">
                    <Button variant = "light">
                        Login
                    </Button>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}