import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Button, Image } from 'react-bootstrap';
import { Card } from 'react-bootstrap';
import axios from 'axios';

function Categories() {
    const [Categories, setCategories] = useState([]);

  

    useEffect(() => {
        axios.get('https://dummyjson.com/products/category-list').then(response => {
            setCategories(response.data);
        });
    }, []);
    return (
        <div>
            <Container className="my-5">
                <h2 className="mb-4 text-center">Categories</h2>
                <Row xs={1} md={2} lg={3} className="g-4">
                     {Categories.map((category, index) => (
                        <Col key={index}>

                            <Link to={`/catproduct/${category}`} className="mt-auto">
                                <Button variant="outline-primary" className="w-100">{category}</Button>
                            </Link>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>

    )
}

export default Categories
