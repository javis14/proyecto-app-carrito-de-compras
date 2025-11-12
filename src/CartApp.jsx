import { Navigate, Route, Routes } from "react-router-dom"
import { NavBarComponent } from "./components/NavBarComponent"
import { ProductsPage } from "./pages/ProductsPage"
import { CartPage } from "./pages/CartPage"
import { ProductProvider } from "./context/ProductProvider"
import { CartProvider } from "./context/CartProvider"

export const CartApp = () => {
    return (
        <>
            <ProductProvider>
                <CartProvider>
                    <NavBarComponent />
                    <div className="container">
                        <Routes>
                            <Route path="/products" element={<ProductsPage />}></Route>
                            <Route path="/my-cart" element={<CartPage />}></Route>
                            <Route path="/*" element={<Navigate to={'/products'} />}></Route>
                        </Routes>
                    </div>
                </CartProvider>
            </ProductProvider>
        </>
    )
}
