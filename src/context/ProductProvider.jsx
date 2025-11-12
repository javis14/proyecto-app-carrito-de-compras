import { useEffect, useState } from "react"
import Swal from "sweetalert2"
import { ProductContext } from './productContext'

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([])

    const fetchProducts = async () => {
        try {
            const response = await fetch('https://fakestoreapi.com/products')
            const data = await response.json()
            setProducts(data)
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: '¡Error!',
                text: 'No se pudieron cargar los productos'
            })
            console.error('Ha ocurrido un error: ', error);
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    return (
        <ProductContext.Provider value={{ products }}>
            {children}
        </ProductContext.Provider>
    )
}
