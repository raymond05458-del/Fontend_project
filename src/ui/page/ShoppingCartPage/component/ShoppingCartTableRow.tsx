import QuantitySelector from "../../../component/QuantitySelector.tsx";
import {Button} from "react-bootstrap";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faTrash} from "@fortawesome/free-solid-svg-icons";

export default function ShoppingCartTableRow(){
    return(
        <>
            <tr className="align-middle">
                <td>
                    <img height = "120" src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT06vrsPvrW3idjjz677-KNH-qISspNLiAWOlbClvza6w&s"/>
                </td>
                <td>多功能智能運動手錶</td>
                <td>$1299.50</td>
                <td><QuantitySelector handleMinusOne={()=>{}}
                                      handlePlusOne={()=>{}}
                                      quantity={3} stock={90}/></td>
                <td>$17880.00</td>
                <td>
                    <Button variant = "danger">
                        <FontAwesomeIcon icon={faTrash}/>
                    </Button>
                </td>
            </tr>
        </>
    )
}

