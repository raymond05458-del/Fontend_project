import TopNavBar from "../../component/TopNavBar.tsx";
import ProductCard from "./component/ProductCard.tsx";
import {Col, Container, Row} from "react-bootstrap";
import {useEffect, useState} from "react";
import type {GetAllProductDto} from "../../../data/ProductType.ts";
import LoadingContainer from "../../component/LoadingContainer.tsx";
import {getAllProduct} from "../../../api/ProductApi.ts";
import {useNavigate} from "@tanstack/react-router";

export default function ProductListingPage(){
    const [dtoList, setDtoList] = useState<GetAllProductDto[] | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);
    const navigate = useNavigate({from:"/"})

    useEffect(()=>{
       const fetchAllProduct = async ()=>{
           try{
               const responseData= await getAllProduct();
               setDtoList(responseData);
               setIsLoading(false);
           } catch {
               void navigate({to: "/error"})
           }

            }
        void fetchAllProduct();
        },[]);


    return(
        <>
            <TopNavBar/>
            <Container className="my-3">
                <Row>
                    {
                        isLoading &&
                        <LoadingContainer/>
                    }
                    {
                        dtoList && !isLoading &&
                        dtoList.map((dto)=>(
                            <Col
                            className ="d-flex justify-content-center my-2"
                        xl={3} lg={4} md={6} sm={12}>
                        <ProductCard dto = {dto}/>
                            </Col>
                        ))
                    }
                </Row>
            </Container>
        </>

    )
}