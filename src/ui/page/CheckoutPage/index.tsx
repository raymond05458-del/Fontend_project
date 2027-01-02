import {Button, Container, Table} from "react-bootstrap";
import mockData from "./response.json";
import {useContext, useEffect, useState} from "react";
import {useNavigate} from "@tanstack/react-router";
import {UserContext} from "../../../context/UserContext.tsx";
import CheckoutTableRow from "./Component/CheckoutTableRow.tsx";
import LoadingContainer from "../../component/LoadingContainer.tsx";

export default function CheckoutPage(){
    const [dto, setDto] = useState<TransactionDto | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    const navigate =useNavigate({from:"/checkout/$tid"});
    const loginUser = useContext(UserContext);

    useEffect(()=>{
        setDto(mockData);
        setIsLoading(false);
    },[])

    return(
       <Container className="my-4">
           <h1 className="my-3">Checkout Page</h1>
           {
               dto && !isLoading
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
                               dto.items.map((transactionProduct)=>(
                                   <CheckoutTableRow
                                       key = {transactionProduct.tpid}
                                       transactionProduct={transactionProduct}
                                   />
                               ))
                           }
                           </tbody>
                       </Table>
                       <div className="d-flex justify-content-between">
                           <h2>Total: $1231231</h2>
                           <Button style={{width:150}}>
                               <h3 className="mb-0">Payment</h3>
                           </Button>
                       </div>
                   </>

                   ):(
                    <LoadingContainer/>
                   )
           }

       </Container>
    )
}