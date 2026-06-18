import React from 'react'
const ProductData=[
    {
        id:1, name:"product1"
    },
    {
        id:2, name:"product2"
    },
    {
        id:3, name:"product3"
    },
    {
        id:4, name:"product4"
    },
]
export default function page() {
  return (
    <>
        <div>my products page</div>
        <ul>

            {
                ProductData.map((product)=>(
                    <div key={product.id}>
                        <li>{product.id}</li>
                        <li>{product.name}</li>
                    </div>
                ))
            }
        </ul>
    </>

  )
}
