import React,{useEffect} from 'react'
import axios from 'axios';

function GetPost() {
    useEffect(() => {
        axios.post('https://jsonplaceholder.typicode.com/users',{
            name: 'John Doe',
            username: 'johndoe',
            email: 'ffggggg@gmail.com'
        }).then(response => {
            console.log(response.data);
        });
    }, []);
    return (
        <div>


        </div>
    )
}

export default GetPost
