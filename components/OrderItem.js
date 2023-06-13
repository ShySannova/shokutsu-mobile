import { Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Currency from 'react-currency-formatter'
import { ChevronDownIcon, ChevronUpIcon } from 'react-native-heroicons/solid'

export default function OrderItem({ product }) {
    const [isItemExpanded, setIsItemExpanded] = useState(false)
    return (
        <TouchableOpacity
            onPress={() => { setIsItemExpanded(!isItemExpanded) }}
            className='bg-white mb-2 p-1'
        >
            {isItemExpanded?
            <View className='absolute right-2 top-2'><ChevronUpIcon color='gray' size={16} /></View>
            :
            <View className='absolute right-2 top-2'><ChevronDownIcon color='gray' size={16} /></View>
            }


            <View>
                <Text>Item : {product?.product.name}</Text>
            </View>

            {isItemExpanded &&
                (<View>
                    <Text className='text-gray-500'>
                        Price : <Currency quantity={product?.product?.price} currency='INR' />
                    </Text>
                    <Text className='text-gray-500'>Quantity : {product?.orderedQuantity}</Text>
                </View>)
            }

            <View>

                <Text>
                    SubTotal : <Currency quantity={product?.orderedQuantity * product?.product?.price} currency='INR' />
                </Text>
            </View>


        </TouchableOpacity>
    )

}