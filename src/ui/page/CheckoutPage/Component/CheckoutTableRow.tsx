import type {Item} from "../../../../data/TransactionType.ts";

interface CheckoutTableRowProps {
    transactionProduct: Item
}

export default function CheckoutTableRow({transactionProduct}: CheckoutTableRowProps) {
    return (
        <tr className="align-middle">
            <td>
                <img height="120" src={transactionProduct.product.imageUrl}
                     alt = "product photo"/></td>
            <td>{transactionProduct.product.name}</td>
            <td>{transactionProduct.product.price}</td>
            <td>{transactionProduct.quantity}</td>
            <td>{transactionProduct.subtotal.toLocaleString()}</td>

        </tr>
    )
}