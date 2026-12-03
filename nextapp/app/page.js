export const instant = false

import Image from "next/image";
import styles from "./page.module.css";
import ProductList from "./components/ProductList";
import UserSearch from "./components/UserSearch";
import Header from "./components/Header";

// import { useState, useEffect } from "react"


export default async function Home() {

  //Products using server components
  const response = await fetch("https://dummyjson.com/products")
  const data = await response.json()

  return (
    <div>
      <Header/>

      <h2>Products</h2>
      <ProductList products={data.products}/>

      <h2>Customers</h2>
      <UserSearch />

    </div>
  );
}
