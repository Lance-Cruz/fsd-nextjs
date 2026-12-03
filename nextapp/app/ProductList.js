function ProductList (props) {
    
    return (
        <div>
            {props.products.map(product=>(
            <p key={product.id}> {"  "} 
            <img src={product.thumbnail}></img>
            {product.title} {"   |   "} 
            {product.price} {"   |   "} 
            {product.rating} {"   |   "} 
            {product.stock} </p>
        ))}
        </div>
    ) 
}

export default ProductList;