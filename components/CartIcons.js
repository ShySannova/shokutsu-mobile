import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { totalCartItemsPrice, useCustomContext } from '../hooks/useAuthCart'
import { useNavigation } from '@react-navigation/native'
import Currency from 'react-currency-formatter'


export default function CartIcons() {

    const navigation = useNavigation()
    const { items } = useCustomContext()
    const totalPrice = totalCartItemsPrice(items)

    if (items.length===0) return null

    return (
        <View className='absolute bottom-6 w-full z-50'>
            <TouchableOpacity 
                onPress={()=>{navigation.navigate('Cart')}}
                className='bg-blue-300 flex-row mx-4 p-4 rounded-lg items-center justify-between'
            >
                <Text className='py-1 px-2 leading-none rounded-lg text-white font-extrabold text-lg bg-blue-400 '>{items.length}</Text>
                <Text className='text-white font-extrabold text-lg'>View Cart</Text>
                <Text className='text-lg text-white font-semibold'>
                    <Currency quantity={totalPrice} currency='INR' />
                </Text>
            </TouchableOpacity>
         </View>
    )
}
