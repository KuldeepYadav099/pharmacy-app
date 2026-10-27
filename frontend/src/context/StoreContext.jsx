import { createContext, useEffect, useState } from "react";
import axios from "axios"
export const StoreContext=createContext(null)
const StoreContextProvider=(props)=>{

    const [cartItems,setCartItems]=useState({});
    const url = "https://pharmacy-backend-nu.vercel.app";
    
    const [token, setToken] = useState(
       localStorage.getItem("token") || ""
    );

    const [food_list,setMedList] = useState([])

    const addToCart= async (itemId)=>{
        if(!cartItems[itemId]){
            setCartItems((prev)=>({...prev,[itemId]:1}))
        }
        else{
            setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
        }
        if (token) {
            await axios.post(url+"/api/cart/add",{itemId},{headers:{token}})
        }
    }

    const removeFromCart= async (itemId)=>{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
        if (token) {
            await axios.post(url+"/api/cart/remove",{itemId},{headers:{token}})
        }
    }
    useEffect(()=>{
        console.log(cartItems);
    },[cartItems])

    const getTotalCartAmount=()=>{
        let totalAmount=0;
        for(const item in cartItems){
            if(cartItems[item]>0){
                let itemInfo=food_list.find((product)=>product._id === item);
                totalAmount+=itemInfo.price*cartItems[item];
            }
        }
        return totalAmount;
    }

    const fetchMedList = async () => {
        const response = await axios.get(url+"/api/med/list");
        setMedList(response.data.data)
    }

    const loadCartData = async (token) => {
    try {
        const response = await axios.post(
            url + "/api/cart/get",
            {},
            { headers: { token } }
        );

        console.log("Cart response:", response.data);

        setCartItems(response.data.cartData || {});
    } catch (error) {
        console.error("Error loading cart:", error);
    }
}


    useEffect(() => {
        async function loadData() {
            await fetchMedList();

            const savedToken = localStorage.getItem("token");

            if (savedToken) {
                await loadCartData(savedToken);
            }
        }

        loadData();
    }, [])


    const contextValue={
       food_list,
       cartItems,
       setCartItems,
       addToCart,
       removeFromCart,
       getTotalCartAmount,
       url,
       token,
       setToken 
    }
    return(
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}
export default StoreContextProvider;