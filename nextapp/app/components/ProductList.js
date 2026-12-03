function ProductList (props) {
    
    return (
        <div>
            {props.products.map(product=>(
            <p key={product.id}> {"  "} 
            <img src={product.thumbnail}></img>
            {product.title} {"   |   Price: "} 
            {product.price} {"   |   Rating: "} 
            {product.rating} {"   |   Stock: "} 
            {product.stock} </p>
        ))}
        </div>
    ) 
}

export default ProductList;