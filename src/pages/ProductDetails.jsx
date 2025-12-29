import React,{useEffect,useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';
import axios from 'axios';
// import { products } from '../data';

const ProductDetails = () => {
     const [products, setProducts] = useState([]);

     const {id} = useParams();

     useEffect(() => {
        axios.get('https://dummyjson.com/products/'+id).then(response => {
            setProducts(response.data);
        });
    }, []);

    return (
        <div>
        <Container className="my-5">
            <Link to="/shop">
                <Button variant="outline-secondary" className="mb-4">Back to Shop</Button>
            </Link>
            <Row>
                <Col md={6}>
                    <Image src={products.images} alt={products.title} fluid rounded />
                </Col>
                <Col md={6}>
                    <h2>{products.title}</h2>
                    <h4 className="text-primary my-3">${products.price}</h4>
                    <p className="lead">{products.description}</p>
                    <Button variant="success" size="lg">Add to Cart</Button>
                </Col>
            </Row>
        </Container>
        </div>
    );
};

export default ProductDetails;
