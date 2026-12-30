import QuantitySelector from "../../../component/QuantitySelector.tsx";
import {Button} from "react-bootstrap";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faTrash} from "@fortawesome/free-solid-svg-icons";
import type {CartItemDto} from "../../../../data/cartItem.ts";
import {useState} from "react";
import {deleteCartItem, patchCartItemQuantity} from "../../../../api/cartItemApi.ts";

interface Props {
    dto: CartItemDto,
    handleQuantityChange: (pid: number, quantity: number) => void,
    handleDelete: (pid: number) => void
}

export default function ShoppingCartTableRow({dto, handleQuantityChange, handleDelete}: Props) {

    const [isLoading, setIsLoading] = useState(false);

    const handleMinusOne = async () => {
        if (dto.cartQuantity > 1) {
            setIsLoading(true);
            await patchCartItemQuantity(dto.pid, dto.cartQuantity - 1)
            handleQuantityChange(dto.pid, dto.cartQuantity - 1)
        }
        setIsLoading(false);
    }
    const handlePlusOne = async () => {
        if (dto.cartQuantity < dto.stock) {
            setIsLoading(true);
            await patchCartItemQuantity(dto.pid, dto.cartQuantity + 1)
            handleQuantityChange(dto.pid, dto.cartQuantity + 1)
        }
        setIsLoading(false);
    }
    const handleDeleteCartItem = async()=>{
        setIsLoading(true);
        await deleteCartItem(dto.pid);
        handleDelete(dto.pid);
        setIsLoading(false);
    }

    return (
        <>
            <tr className="align-middle">
                <td>
                    <img height="120" src={dto.imageUrl} alt="product Photo"/></td>
                <td>{dto.name}</td>
                <td>{dto.price.toLocaleString()}</td>
                <td><QuantitySelector handleMinusOne={handleMinusOne}
                                      handlePlusOne={handlePlusOne}
                                      quantity={dto.cartQuantity}
                                      stock={dto.stock}
                                      isLoading={isLoading}/></td>
                <td>{(dto.cartQuantity * dto.price)}</td>
                <td>
                    <Button variant="danger" onClick ={handleDeleteCartItem}>
                        <FontAwesomeIcon icon={faTrash}/>
                    </Button>
                </td>
            </tr>
        </>
    )
}

