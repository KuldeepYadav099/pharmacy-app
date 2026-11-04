import React, { useState, useEffect } from 'react'
import './Orders.css'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../../assets/assets'
import { useAdmin } from '../../context/AdminContext'

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([])
  const { token } = useAdmin()

  const fetchAllOrders = async () => {
    try {
      const response = await axios.get(url + '/api/order/list', { headers: { token } })

      if (response.data.success) {
        setOrders(response.data.data)
      } else {
        toast.error('Error fetching orders')
      }
    } catch (error) {
      console.error('Fetch orders error:', error)
      toast.error('Could not fetch orders')
    }
  }

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        url + '/api/order/status',
        {
          orderId,
          status: event.target.value
        },
        { headers: { token } }
      )

      if (response.data.success) {
        toast.success('Order status updated');
        await fetchAllOrders();
      } else {
        toast.error('Failed to update order status');
      }
    } catch (error) {
      console.error('Status update error:', error);
      toast.error('Could not update order status');
    }
  }

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="order add">
      <h3>Order Page</h3>

      <div className="order-list">
        {orders.map((order) => (
          <div key={order._id} className="order-item">
            <img src={assets.parcel_icon} alt="" />

            <div>
              <p className="order-item-Med">
                {order.items.map((item, index) => (
                  <span key={item._id || index}>
                    {item.name} x {item.quantity}
                    {index !== order.items.length - 1 ? ' , ' : ''}
                  </span>
                ))}
              </p>

              <p className="order-item-name">
                {order.address.firstName} {order.address.lastName}
              </p>

              <div className="order-item-address">
                <p>{order.address.street},</p>
                <p>
                  {order.address.city}, {order.address.state},{' '}
                  {order.address.country}, {order.address.zipcode}
                </p>
              </div>

              <p className="order-item-phone">
                {order.address.phone}
              </p>
            </div>

            <p>Items: {order.items.length}</p>
            <p>${order.amount}</p>

            <select
              value={order.status}
              onChange={(event) => statusHandler(event, order._id)}
            >
              <option value="Med Processing">Med Processing</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders;
