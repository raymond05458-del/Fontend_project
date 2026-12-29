import TopNavBar from "../../component/TopNavBar.tsx";
import {Container} from "react-bootstrap";
import {useEffect} from "react";
import {getAccessToken} from "../../../authService/firebaseAuthService.ts";
import axios from "axios";

export default function ShoppingCart(){

    useEffect(()=>{
        const fetchCartItems= async ()=>{

            const idToken = await getAccessToken()
            const responseData =
                    await axios.get("http://localhost:8080/cart/items",
                {
                    headers:{
                        Authorization: "Bearer" + idToken
                    }
                });
            console.log(responseData);
        }
        void fetchCartItems();
    },[]);

    return(
        <>
            <TopNavBar/>
            <Container>
                <h1>
                    Shopping Cart
                </h1>
            </Container>

        </>
    )
}