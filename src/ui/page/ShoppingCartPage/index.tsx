import TopNavBar from "../../component/TopNavBar.tsx";
import {Button, Container, Table} from "react-bootstrap";
import ShoppingCartTableRow from "./component/ShoppingCartTableRow.tsx";


export default function ShoppingCartPage(){



    return(
        <>
            <TopNavBar/>
            <Container className ="mb-5">
                <h1 className="my-3">
                    Shopping Cart
                </h1>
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
                        Array.from({length:5}).map(
                            ()=>(
                                <ShoppingCartTableRow/>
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
            </Container>

        </>
    )
}