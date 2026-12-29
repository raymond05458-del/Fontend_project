import {Button, Container, Navbar, Spinner} from "react-bootstrap";
import {Link, useNavigate} from "@tanstack/react-router";
import {useContext} from "react";
import {UserContext} from "../../context/UserContext.tsx";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCartShopping} from "@fortawesome/free-solid-svg-icons";
import {signOut} from "../../authService/firebaseAuthService.ts";

export default function TopNavBar(){
    const navigate = useNavigate();
    const loginUser=useContext(UserContext);

    const renderLoginContainer =()=>{
        if (loginUser){
            return(
                <>
                    <div className="text-white me-3">
                        {loginUser.email}
                    </div>
                    <div>
                        <Link to ={"/cart"}>
                        <Button className = "me-3" variant="warning">
                            <FontAwesomeIcon icon={faCartShopping} style ={{color:"rgb(255,255,255)",}}/>
                        </Button>
                        </Link>
                    </div>
                    <div>
                        <Button variant="danger" onClick = {()=> signOut()}>
                           Logout
                        </Button>
                    </div>
                </>
            )
        }else if (loginUser === null){
            return(
            <Button
                variant="light"
                onClick = {()=>{
                    void navigate({to:"/Login"})
                }}
            >
                Login
            </Button>
            )
        }else{
            return(
                <Spinner className="text-white"/>
            )
        }
    }

    return(
        <Navbar bg="dark" data-bs-theme="dark" sticky="top">
            <Container>
                <Link to ="/" style={{textDecoration:'none'}}>
                    <Navbar.Brand>Audio Shop</Navbar.Brand>
                </Link>

                <Navbar.Toggle />
                <Navbar.Collapse className="justify-content-end">
                    {renderLoginContainer()}
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}