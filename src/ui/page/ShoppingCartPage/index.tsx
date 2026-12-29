import TopNavBar from "../../component/TopNavBar.tsx";
import {Button, Container, Table} from "react-bootstrap";
import ShoppingCartTableRow from "./component/ShoppingCartTableRow.tsx";
import mockData from "./response.json";
import {useContext, useEffect, useState} from "react";
import type {CartItemDto} from "../../../data/cartItem.ts";
import {useNavigate} from "@tanstack/react-router";
import {UserContext} from "../../../context/UserContext.tsx";
import LoadingContainer from "../../component/LoadingContainer.tsx";


export default function ShoppingCartPage(){
    const [dtoList, setDtoList] = useState<CartItemDto[] | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate({from:"/cart/"});
    const loginUser = useContext(UserContext);

    useEffect(()=>{
        setDtoList(mockData);
        setIsLoading(false);
    })

    return(
        <>
            <TopNavBar/>
            {dtoList && !isLoading ?
                (
                <Container className ="mb-5">
                    <h1 className="my-3">
                        Shopping Cart
                    </h1>
                    {
                        (dtoList.length>0)
                    ?(
                        <>
                    <Table>
                        <thead>
                        <tr>
                            <th></th>
                            <th>Name</th>
                            <th>Unit Price</th>
                            <th>Quantity</th>
                            <th>Subtotal</th>
                            <th></th>
                        </tr>
                        </thead>
                        <tbody>
                        {
                            dtoList.map(
                                (dto)=>(
                                    <ShoppingCartTableRow
                                        dto={dto}
                                        key={dto.pid}/>
                                )
                            )
                        }
                        </tbody>
                    </Table>
                    <div className="d-flex justify-content-between">
                        <h2>Total $xxxxx</h2>
                        <Button style={{width:150}}>
                            <h3 className="mb-0">Payment</h3>
                        </Button>
                    </div>
                        </>
                    ): (
                        <h1>Cart is empty!</h1>
                        )
                    }
                </Container>
                ) :
                (
                    <LoadingContainer/>
                )

            }


        </>
    )
}