import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {Button, Stack} from "react-bootstrap";
import {faMinus, faPlus} from "@fortawesome/free-solid-svg-icons";

interface Props{
    handleMinusOne: ()=>void,
    handlePlusOne: ()=>void,
    quantity: number,
    stock: number
}

export default function QuantitySelector({handleMinusOne, handlePlusOne,quantity,stock}:Props){
    return(
        <Stack direction="horizontal">
        <Button style={{height:40,width:40,textAlign:"center", padding:0}}
            onClick = {handleMinusOne}
            disabled = {quantity <= 1}
        >
            <FontAwesomeIcon icon={faMinus} beat />
        </Button>
            <div className="mx-2">
                {quantity}
            </div>
            <Button style={{height:40,width:40,textAlign:"center", padding:0}}
                    onClick = {handlePlusOne}
                    disabled = {quantity >= stock}
            >
                <FontAwesomeIcon icon={faPlus} beat />
            </Button>
        </Stack>
    )
}