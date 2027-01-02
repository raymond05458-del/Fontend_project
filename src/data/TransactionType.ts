export interface TransactionDto {
    tid:      number;
    buyerUid: number;
    dateTime: string;
    status:   string;
    total:    number;
    items:    Item[];
}

export interface Item {
    tpid:     number;
    product:  Product;
    quantity: number;
    subtotal: number;
}

export interface Product {
    pid:         number;
    name:        string;
    description: string;
    imageUrl:    string;
    price:       number;
    stock:       number;
}
