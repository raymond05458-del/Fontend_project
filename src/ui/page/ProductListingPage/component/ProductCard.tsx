import {Button, Card} from "react-bootstrap";
import type {GetAllProductDto} from "../../../../data/ProductType.ts";
import {Link} from "@tanstack/react-router";

interface Props{
    dto:GetAllProductDto
}

export default function ProductCard({dto}:Props){
    return(
        <>
            <Card style={{ width: '18rem' }}>
                <div className ="d-flex justify-content-center align-items-center my-3">
                <div style={{
                    width:200,
                    height:200,
                    backgroundImage:`url(${dto.imageUrl}`,
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',     // 置中
                }}>
                </div>
                </div>
                    <Card.Body>
                    <Card.Title style = {{height:"6rem"}} className = "mb-2">{dto.name}</Card.Title>
                    <Card.Text style = {{height:"3rem"}}>
                        {dto.price.toLocaleString()}<br/>
                        {dto.hasStock? "Stock available": "No stock"}
                    </Card.Text>
                    <Link to = {"/product/$productId"} params = {{productId:dto.pid.toLocaleString()}}>
                    <Button variant="primary">Detail</Button>
                    </Link>
                </Card.Body>
            </Card>
        </>
    )
}