export const instant = false

async function Products({}){
    
    //Products using server components
    const response = await fetch("https://dummyjson.com/products")
    const data = await response.json()

    return (
        <div>
            {data.products.map(product=>( // Thumbnails needs to be added
            <p key={product.id}> {"  "} {product.title} {"   |   "} {product.price} {"   |   "} {product.rating} {"   |   "} {product.stock} </p>
        ))}
        </div>
    )
}

export default Products;