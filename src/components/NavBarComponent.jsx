import { ShoppingCart } from '@mui/icons-material'
import { Badge } from '@mui/material'
import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { CartContext } from '../context/cartContext'
import '../styles/NavBarComponent.css'

export const NavBarComponent = () => {
    const { shoppingList } = useContext(CartContext)
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <NavLink to={'/products'} className="navbar-brand" href="/products">Productos</NavLink>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <NavLink to={'/my-cart'} className="nav-link" href="/my-cart">Mi carrito</NavLink>
                            </li>
                        </ul>
                    </div>
                    <NavLink to={'/my-cart'} className="cart-icon">
                        <Badge badgeContent={shoppingList.length} color="primary">
                            <ShoppingCart />
                        </Badge>
                    </NavLink>
                </div>
            </nav>
        </>
    )
}
