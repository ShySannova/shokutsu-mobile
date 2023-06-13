import { Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { ChevronDoubleDownIcon, ChevronDoubleUpIcon} from 'react-native-heroicons/solid'
import Currency from 'react-currency-formatter'
import OrderItem from './OrderItem'
import { useNavigation } from '@react-navigation/native'

export default function OrderItems({ order, totalPrice }) {
    const navigation = useNavigation()
    const [isOrderExpanded, setIsOrderExpanded] = useState(false)
    
    function handlePayment(){
        navigation.navigate('Payment')
    }

    function setBtn(status, id) {
        if (status === 0) {
            return (
                <>
                    <TouchableOpacity disabled className='bg-gray-400 py-1 px-2 rounded-lg'>
                        <Text className='text-white'>
                            Waiting For Acceptance
                        </Text>
                    </TouchableOpacity>
                    <Text className='text-green-600 mt-1'>Please Check After 5 min...</Text>
                </>
            )
        }
        if (status === 1) {
            return (<TouchableOpacity className='bg-blue-400 py-1 px-2 rounded-lg' onPress={() => {
                  handlePayment()
            }}>
                <Text className='text-white'>
                    Proceed To Checkout
                </Text>
            </TouchableOpacity>)
        }
        if (status === 3) {
            return (
                <>
                    <TouchableOpacity disabled className='bg-green-400 py-1 px-2 rounded-lg'>
                        <Text>
                            Out For Delivery
                        </Text>
                    </TouchableOpacity>
                    <View className='items-center'>
                        <Text className='text-gray-600 my-1'>Payment : Done</Text>
                        <Text className='text-gray-400'>Will Be Delivered Within 30 min...</Text>
                    </View>
                </>
            )
        }
        if (status === 4) {
            return (
                <>
                    <TouchableOpacity disabled className='bg-blue-400 py-1 px-2 rounded-lg'>
                        <Text>
                            Request Again
                        </Text>
                    </TouchableOpacity>
                    <View className='items-center'>
                        <Text className='text-gray-600 my-1'>Rejected By Restaurant</Text>
                        <Text className='text-gray-400'>Please Try Again After Few Minutes...</Text>
                    </View>
                </>
            )
        }
    }

    return (
        <View className='bg-gray-200 mb-4'>
            <TouchableOpacity
                onPress={() => { setIsOrderExpanded(!isOrderExpanded) }}
                className='bg-gray-300 items-center justify-center py-1'>
                <Text>OrderID :</Text>
                <Text className='text-gray-600'>{order._id}</Text>
                {isOrderExpanded?
                <View className='absolute right-2 bg-gray-400 p-1'><ChevronDoubleUpIcon color='white' size={16} /></View>
                :
                <View className='absolute right-2 bg-gray-400 p-1'><ChevronDoubleDownIcon color='white' size={16} /></View>
                }
            </TouchableOpacity>
            {isOrderExpanded ?
                <View className='py-1 px-2'>
                    {order?.products.map((product, index) => {
                        totalPrice += product.orderedQuantity * product.product.price;

                        return (
                            <OrderItem product={product} key={index} />
                        )
                    })}
                </View>
                :
                <View className='py-1 px-2'>
                    {order?.products.map((product, index) => {
                        totalPrice += product.orderedQuantity * product.product.price;
                    })}
                </View>
            }
            <View className='bg-gray-300 items-center py-1'>
                <Text>
                    TOTAL : <Currency quantity={totalPrice} currency='INR' />
                </Text>
            </View>
            <View className='items-center bg-gray-300 pb-2'>
                {
                    setBtn(order?.status, order?._id)
                }
            </View>
        </View>
    )
}