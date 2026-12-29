import QuantitySelector from "../../../component/QuantitySelector.tsx";
import {Button} from "react-bootstrap";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faTrash} from "@fortawesome/free-solid-svg-icons";
import type {CartItemDto} from "../../../../data/cartItem.ts";

interface Props{
    dto: CartItemDto
}

export default function ShoppingCartTableRow({dto}:Props){
    return(
        <>
            <tr className="align-middle">
                <td>
                    <img height = "120" src = {dto.imageUrl} alt="product Photo"/> </td>
                <td>{dto.name}</td>
                <td>{dto.price.toLocaleString()}</td>
                <td><QuantitySelector handleMinusOne={()=>{}}
                                      handlePlusOne={()=>{}}
                                      quantity={dto.cartQuantity} stock={dto.stock}/></td>
                <td>{(dto.cartQuantity * dto.price)}</td>
                <td>
                    <Button variant = "danger">
                        <FontAwesomeIcon icon={faTrash}/>
                    </Button>
                </td>
            </tr>
        </>
    )
}

