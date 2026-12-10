import { useState } from 'react'
import { pizzaCart } from '../pizzas'
import { formatNumber } from '../utils/formatNumber'

const Cart = () => {
    const [cart, setCart] = useState(pizzaCart)

    // amount es 1 para sumar y -1 para restar
    const changeCount = (id, amount) => {
        const newCart = cart
            .map((pizza) =>
                pizza.id === id ? { ...pizza, count: pizza.count + amount } : pizza
            )
            .filter((pizza) => pizza.count > 0)

        setCart(newCart)
    }

    const total = cart.reduce((sum, pizza) => sum + pizza.price * pizza.count, 0)

    return (
        <div className="container my-5">
            <div className="col-12 col-md-8 col-lg-6 mx-auto">
                <h5>Detalles del pedido:</h5>

                {cart.map((pizza) => (
                    <div className="d-flex align-items-center gap-3 my-3" key={pizza.id}>
                        <img
                            src={pizza.img}
                            alt={pizza.name}
                            width="60"
                            height="45"
                            className="rounded object-fit-cover"
                        />
                        <span className="flex-grow-1 text-capitalize">{pizza.name}</span>
                        <span>${formatNumber(pizza.price)}</span>
                        <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => changeCount(pizza.id, -1)}
                        >
                            -
                        </button>
                        <span>{pizza.count}</span>
                        <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => changeCount(pizza.id, 1)}
                        >
                            +
                        </button>
                    </div>
                ))}

                <h3 className="my-4">Total: ${formatNumber(total)}</h3>
                <button className="btn btn-dark">Pagar</button>
            </div>
        </div>
    )
}

export default Cart
