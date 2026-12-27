import TopNavBar from "../../component/TopNavBar.tsx";
import {Button, Container, Stack} from "react-bootstrap";
import QuantitySelector from "../../component/QuantitySelector.tsx";
import {useEffect, useState} from "react";
import type {ProductDto} from "../../../data/ProductType.ts";
import LoadingContainer from "../../component/LoadingContainer.tsx";
import {useNavigate, useParams} from "@tanstack/react-router";
import {getProductByPid} from "../../../api/ProductApi.ts";

export default function ProductDetailPage(){
    const [productDto, setProductDto] = useState<ProductDto | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const navigate = useNavigate({from:"/product/$productId"})
    const {productId} = useParams({from:"/product/$productId"})

    const handleMinusOne =()=>{
        if(quantity>1){
            setQuantity((prevState)=>(prevState-1))
        }
    }

    const handelPlusOne =()=>{
        if(productDto && quantity < productDto.stock){
            setQuantity((prevState)=>(prevState + 1))
        }
    }

    useEffect(()=>{
        const fetchProductByPid = async()=>{
            try{
                const responseData = await getProductByPid(productId)
            setProductDto(responseData);
            setIsLoading(false);
            }catch{
                void navigate({to:"/error"})
            }
    }
    void fetchProductByPid()
    },[]);


    const renderAddCartBtn =()=>{
        if (productDto && productDto.stock > 0 ){
            return(
                <Button style={{height:40,textAlign:"center"}}
                        className = "mx-3">
                    Add to Cart
                </Button>
            )
        }else{
            return(
            <Button className="ms-3" variant="danger">
                No Stock
            </Button>
            )
        }
    }

    return(
        <>
        <TopNavBar/>
            {
                isLoading &&
                <LoadingContainer/>
            }
            {
                productDto && !isLoading &&

            <Container>
                < img src={productDto.imageUrl}
                      alt = "product photo"
                      className="my-3"
                      style ={{height:300}}/>
                <h3 className="mb-3">{productDto.name}</h3>
                <h5 className="mb-3">${productDto.price.toLocaleString()}</h5>
                <h5 className="mb-3" style ={{whiteSpace:"pre-line"}}>
                    {productDto.description}</h5>

                <Stack direction="horizontal">

                <QuantitySelector
                    handleMinusOne = {handleMinusOne}
                    handlePlusOne = {handelPlusOne}
                    quantity = {quantity}
                    stock = {productDto.stock}
                />
                {renderAddCartBtn()}

                </Stack>
            </Container>
            }
        </>
    )
}