import React, { useContext, useEffect, useState, } from 'react';
import './PlaceOrder.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const PlaceOrder = () => {
  const {
    getTotalCartAmount,
    token,
    food_list,
    cartItems,
    url
  } = useContext(StoreContext);

  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  });

  const onChangeHandler = (event) => {
    const { name, value } = event.target;

    setData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const placeOrder = async (event) => {
    event.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      if (!token) {
        alert('Please log in before placing your order.');
        return;
      }

      const orderItems = food_list
        .filter((item) => (cartItems?.[item._id] ?? 0) > 0)
        .map((item) => ({
          ...item,
          quantity: cartItems[item._id]
        }));

      if (orderItems.length === 0) {
        alert('Your cart is empty. Please add a medicine first.');
        return;
      }

      const subtotal = getTotalCartAmount();

      if (!Number.isFinite(subtotal) || subtotal <= 0) {
        alert('Your cart total is invalid. Please check your cart.');
        return;
      }

      const orderData = {
        address: data,
        items: orderItems,
        amount: subtotal + 2
      };

      console.log('Sending order:', orderData);

      const response = await axios.post(
        url + '/api/order/place',
        orderData,
        {
          headers: {
            token: token
          }
        }
      );

      console.log('Backend response:', response.data);

      if (response.data.success && response.data.session_url) {
        window.location.href = response.data.session_url;
      } else {
        console.error(
          'Stripe session URL missing:',
          response.data
        );

        alert(
          response.data.message ||
          'Unable to start payment. Check the browser console.'
        );
      }
    } catch (error) {
      console.error('Payment error:', error);
      console.error(
        'Backend error response:',
        error.response?.data
      );

      alert(
        error.response?.data?.message ||
        error.message ||
        'Payment failed. Please check the console.'
      );
    } finally {
      setLoading(false);
    }
  };

  const navigate = useNavigate();

  useEffect(()=>{
    if (!token) {
      navigate('/cart')
    }
    else if(getTotalCartAmount()===0)
    {
      navigate('/cart')
    }
  },[token])

  const totalAmount = getTotalCartAmount();

  return (
    <form onSubmit={placeOrder} className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery Information</p>

        <div className="multi-fields">
          <input
            required
            name="firstName"
            onChange={onChangeHandler}
            value={data.firstName}
            type="text"
            placeholder="First name"
          />

          <input
            required
            name="lastName"
            onChange={onChangeHandler}
            value={data.lastName}
            type="text"
            placeholder="Last name"
          />
        </div>

        <input
          required
          name="email"
          onChange={onChangeHandler}
          value={data.email}
          type="email"
          placeholder="Email address"
        />

        <input
          required
          name="street"
          onChange={onChangeHandler}
          value={data.street}
          type="text"
          placeholder="Street"
        />

        <div className="multi-fields">
          <input
            required
            name="city"
            onChange={onChangeHandler}
            value={data.city}
            type="text"
            placeholder="City"
          />

          <input
            required
            name="state"
            onChange={onChangeHandler}
            value={data.state}
            type="text"
            placeholder="State"
          />
        </div>

        <div className="multi-fields">
          <input
            required
            name="zipcode"
            onChange={onChangeHandler}
            value={data.zipcode}
            type="text"
            placeholder="Zip code"
          />

          <input
            required
            name="country"
            onChange={onChangeHandler}
            value={data.country}
            type="text"
            placeholder="Country"
          />
        </div>

        <input
          required
          name="phone"
          onChange={onChangeHandler}
          value={data.phone}
          type="tel"
          placeholder="Phone"
        />
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>

          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${totalAmount}</p>
            </div>

            <hr />

            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${totalAmount === 0 ? 0 : 2}</p>
            </div>

            <hr />

            <div className="cart-total-details">
              <b>Total</b>
              <b>
                ${totalAmount === 0 ? 0 : totalAmount + 2}
              </b>
            </div>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'PROCESSING...' : 'PROCEED TO PAYMENT'}
          </button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
