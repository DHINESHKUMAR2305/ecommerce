import { useState } from 'react';
import {Link} from 'react-router-dom'
import { toast } from 'react-toastify';
import { Fragment } from 'react/jsx-runtime'

const Cart =({cartitem,setCartitem})=>
{

    const [complete, setComplete] = useState(false);

    const increaseqty = (item)=>
    {
        if(item.product.stock==item.qty)
        {
            return
        }

        const updateitem = cartitem.map((i)=>
        {
            if(i.product._id==item.product._id)
            {
                i.qty++;
            }
            return i 
        })
        setCartitem(updateitem)
    }

    const decreaseqty = (item)=>
    {
        if(item.qty>1)
        {
            const updateitem = cartitem.map((i)=>
            {
                if(i.product._id==item.product._id)
                {
                    i.qty--;
                }
                return i
            })   
            setCartitem(updateitem)
        }
    }

    const removeitem =(item)=>
    {
        const updateitem = cartitem.filter((i)=>
        {
            if(i.product._id != item.product._id)
            {
                return true
            }
        })
        setCartitem(updateitem)
    }

    const placeorderhandler = () => {
    fetch(process.env.REACT_APP_API_URL + "/order", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cartitem)
    })
    .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message);
        }

        setCartitem([]);
        setComplete(true);
        toast.success("Order placed successfully!");
    })
    .catch((error) => {
        toast.error(error.message);
    });
};

    return cartitem.length > 0 ? <Fragment>
            <div class="container container-fluid">
                <h2 class="mt-5">Your Cart: <b>{cartitem.length} items</b></h2>
                
                <div class="row d-flex justify-content-between">
                    <div class="col-12 col-lg-8">
                        {
                        cartitem.map((item)=>
                        (<Fragment>
                            <hr />
                            <div class="cart-item">
                                <div class="row">
                                    <div class="col-4 col-lg-3">
                                        <img src={item.product.images[0].image} alt={item.product.name} height="90" width="115" />
                                    </div>

                                    <div class="col-5 col-lg-3">
                                        <Link to={"/product/"+item.product._id}>{item.product.name}</Link>
                                    </div>


                                    <div class="col-4 col-lg-2 mt-4 mt-lg-0">
                                        <p id="card_item_price">${item.product.price}</p>
                                    </div>

                                    <div class="col-4 col-lg-3 mt-4 mt-lg-0">
                                        <div class="stockCounter d-inline">
                                            <span class="btn btn-danger minus" onClick={()=>decreaseqty(item)}>-</span>
                                            <input type="number" class="form-control count d-inline" value={item.qty} readOnly />

                                            <span class="btn btn-primary plus" onClick={()=>increaseqty(item)}>+</span>
                                        </div>
                                    </div>

                                    <div class="col-4 col-lg-1 mt-4 mt-lg-0">
                                        <i id="delete_cart_item" onClick={() => removeitem(item)} class="fa fa-trash btn btn-danger"></i>
                                    </div>

                                </div>
                            </div>
                        </Fragment>))
                        }
                        
                    </div>

                    <div class="col-12 col-lg-3 my-4">
                        <div id="order_summary">
                            <h4>Order Summary</h4>
                            <hr />
                            <p>Subtotal:  <span class="order-summary-values">{cartitem.reduce((acc,item)=>(acc+item.qty),0)} (units)</span></p>
                            <p>Est. total: <span class="order-summary-values">$ {Number(cartitem.reduce((acc,item)=>(acc+item.product.price*item.qty),0)).toFixed(2)}</span></p>

                            <hr />
                            <button id="checkout_btn" class="btn btn-primary btn-block" onClick={placeorderhandler}>Place Order</button>
                        </div>
                    </div>
                </div>
            </div>
        </Fragment> : (!complete ? <h2 className="mt-5">Your cart is empty</h2>
        :    <Fragment>
                <h2 className='mt-5'>Order Complete!</h2>
                <p>Your order has been placed succesfully.</p>
            </Fragment>
    )


    
}


export default Cart