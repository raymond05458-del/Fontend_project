import TopNavBar from "../../component/TopNavBar.tsx";
import {Alert, Button, Container, Form} from "react-bootstrap";
import {signInWithEmailAndPassword, signInWithGoogle} from "../../../authService/firebaseAuthService.ts";
import {useNavigate, useRouter} from "@tanstack/react-router";
import {useContext, useEffect, useState} from "react";
import {GoogleLoginButton} from "react-social-login-buttons";
import {UserContext} from "../../../context/UserContext.tsx";

export default function LoginPage(){
    const router = useRouter()
    const [isLoginFailed, setIsLoginFailed] = useState(false);
    const [isLoginIng, setIsLoginIng] = useState(false);
    const loginUser = useContext(UserContext);
    const navigate = useNavigate({from:"/Login/"});
    const [loginBtnClicked, setLoginBtnClicked] = useState(false);

    const handleSubmit = async (event:React.SubmitEvent<HTMLFormElement>)=>{
        event.preventDefault();

        const formData = new FormData(event.target);

        const email: string = formData.get("email")?.toString()?? "";
        const password: string = formData.get("password")?.toString()?? "";

        setIsLoginIng(true);
        const result = await signInWithEmailAndPassword(email, password);
        setLoginBtnClicked(true);
        if (!result){
            setLoginBtnClicked(false);
            setIsLoginFailed(true);
        }
        setIsLoginIng(false);
    }

    const handleGoogleLogin = async () =>{
       const result = await signInWithGoogle();
       setLoginBtnClicked(true);
       if (!result) {
           setLoginBtnClicked(false);
           setIsLoginFailed(true);
       }
    }
    //check state whether url login or submit form login
    useEffect(()=>{
        if(loginBtnClicked && loginUser){
            router.history.back();
        }else if(loginUser){
            void navigate({to:"/"})
        }
    },[loginUser]);

    return(
        <>
            <TopNavBar/>
            <Container>
                <Form
                onSubmit={handleSubmit}
                >
                    { isLoginFailed &&
                    <Alert variant="danger">
                        Login Failed!
                    </Alert>
                    }

                    <Form.Group className="my-3" controlId="formBasicEmail">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control type="email" name="email" placeholder="Enter email" />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" name="password" placeholder="Password" />
                    </Form.Group>

                    <Button style = {{width:"100%"}} variant="primary" type="submit" disabled={isLoginIng}>
                        Login
                    </Button>
                </Form>
                <hr/>
                <GoogleLoginButton onClick={handleGoogleLogin} />

            </Container>
        </>
    )
}