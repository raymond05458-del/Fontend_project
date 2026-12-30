import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {Button, Spinner, Stack} from "react-bootstrap";
import {faMinus, faPlus} from "@fortawesome/free-solid-svg-icons";

interface Props {
    handleMinusOne: () => void,
    handlePlusOne: () => void,
    quantity: number,
    stock: number,
    isLoading?: boolean
}

export default function QuantitySelector({handleMinusOne, handlePlusOne, quantity, stock, isLoading= false}: Props) {
    return (
        <Stack direction="horizontal">
            <Button style={{height: 40, width: 40, textAlign: "center", padding: 0}}
                    onClick={handleMinusOne}
                    disabled={quantity <= 1 || isLoading}
            >
                <FontAwesomeIcon icon={faMinus} beat/>
            </Button>
            <div className="mx-2">
                {isLoading?<Spinner/> : quantity}
            </div>
            <Button style={{height: 40, width: 40, textAlign: "center", padding: 0}}
                    onClick={handlePlusOne}
                    disabled={quantity >= stock || isLoading}
            >
                <FontAwesomeIcon icon={faPlus} beat/>
            </Button>
        </Stack>
    )
}