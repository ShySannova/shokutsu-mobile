import React, { createContext, useContext, useReducer } from 'react'

const AuthCartContext = createContext();


const initialStateAuthCart = {
    items: [],
    userInfo: {
        id: null,
        name: null
    }
}

function reducer(state, action) {

    switch (action.type) {
        case 'ADD_USER':
            return { ...state, ...state.userInfo.id = action.payload.id, ...state.userInfo.name = action.payload.name }
            break;
        case 'REMOVE_USER':
            return { ...state, ...state.userInfo.id = null, ...state.userInfo.name = null }
            break;
        case 'ADD_DISH':
            return { ...state, ...state.items.push(action.payload) }
            break;
        case 'RESET_CART':
            return {
                ...state,
                items: state.items.filter((item) => {
                    return item._id !== action.payload
                })
            }
        case 'DECRE_ITEM':
            return {
                ...state,
                ...state.items.splice(state.items.findIndex((item) => {
                    return item._id === action.payload
                }), 1)
            }
        case 'DEL_CART_ITEMS':
            return {
                ...state,
                items: []
            }
            break;
        default:
            break;
    }
    return state;
}


export default function AuthCartProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialStateAuthCart)


    function addUser(data) {
        return dispatch({
            type: 'ADD_USER',
            payload: data,
        })
    }
    function removeUser() {
        return dispatch({
            type: 'REMOVE_USER',
        })
    }
    function addDish(items) {
        return dispatch({
            type: 'ADD_DISH',
            payload: items,
        })
    }

    function resetCart(id) {
        return dispatch({
            type: 'RESET_CART',
            payload: id,
        })
    }

    function decrementItem(id) {
        return dispatch({
            type: 'DECRE_ITEM',
            payload: id,
        })
    }
    function delCartItems() {
        return dispatch({
            type: 'DEL_CART_ITEMS',
        })
    }

    return (
        <AuthCartContext.Provider value={{ ...state, addDish, resetCart, decrementItem, addUser, removeUser, delCartItems }}>
            {children}
        </AuthCartContext.Provider>
    )
}

export const useCustomContext = () => {
    return (
        useContext(AuthCartContext)
    )
}


export const cartItemWithId = (state, id) => {
    return (
        state.filter((item) => {
            return item._id === id
        })
    )
}

export const totalCartItemsPrice = (items) => {
    return items.reduce((total, item) => {
        return total += item.price
    }, 0)
}

