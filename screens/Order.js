import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { XCircleIcon } from 'react-native-heroicons/solid'
import { useCustomContext } from '../hooks/useAuthCart'
import OrderItems from '../components/OrderItems'





export default function Order() {

    const navigation = useNavigation()
    const { userInfo } = useCustomContext()
    const [orders, setOrders] = useState(null);

    useEffect(() => {
        getOrder();
    }, [])

    async function getOrder() {
        try {
            let res = await fetch(`https://restaurant-api-j6n4.onrender.com/customer/orders/${userInfo?.id}`)

            let data = await res.json()

            if (data.success) {
                setOrders(data.data.reverse())
            }
        }
        catch (err) {
            console.log(err)
        }
    }



    return (
        <SafeAreaView className='flex-1'>
            <View className='flex-1'>
                <View className='items-center py-2 bg-white justify-center shadow-sm'>
                    <View>
                        <Text className='text-lg font-bold text-center'>Orders</Text>
                        <Text className='text-gray-400 text-center'>All List</Text>
                    </View>
                    <View className='absolute right-6'>
                        <TouchableOpacity
                            onPress={navigation.goBack}
                        >
                            <XCircleIcon color='lightblue' size={40} />
                        </TouchableOpacity>
                    </View>
                </View>
                <View className='flex-1 mt-4 p-4 bg-white'>
                    <ScrollView className='flex-1' showsVerticalScrollIndicator={false}>
                        {orders?.map((order, index) => {
                            let totalPrice = 0;
                            return (<OrderItems order={order} key={index} totalPrice={totalPrice} />)
                        })}
                    </ScrollView>
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})