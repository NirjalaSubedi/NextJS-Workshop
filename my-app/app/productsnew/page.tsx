import React from 'react';
import Image from "next/image";
import { notFound } from 'next/navigation';

type Products = {
    "id": number,
    "title": string,
    "price": number,
    "description": string,
    "category": string,
    "image": string
}

export default  async function page() {
    const res = await fetch ("https://fakestoreapi.com/products");
    const data = await res.json() as Products[] | null;
    if(!data || !data.length){
        return notFound();
    }
  return (
    <div>
        <h1>Product fake store api</h1>
        {data.map(
            (data)=>(
                <Productacard key={data.id} data={data}/>
            )
        )}
    </div>
  )
}

function Productacard({data}:{data:Products}){
    return(
        <div>
        <Image alt={data.title} src={data.image} height={500} width={300} unoptimized/>
        <div>
            <div><h1>{data.title}</h1></div>
            <p>{data.price}</p>
            <p>{data.description}</p>
        </div>
    </div>
    )
}
