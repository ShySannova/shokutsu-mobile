import { Alert, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useMemo } from 'react'
import { useNavigation } from '@react-navigation/native'
import { totalCartItemsPrice, useCustomContext } from '../hooks/useAuthCart';
import { XCircleIcon, TrashIcon } from 'react-native-heroicons/solid';
import Currency from 'react-currency-formatter'

export default function Cart() {
    const navigation = useNavigation();
    const { items, userInfo, decrementItem, delCartItems } = useCustomContext()
    const totalPrice = totalCartItemsPrice(items)

    let groupedItems = [];

    useMemo(() => {
        groupedItems = items.reduce((results, item) => {
            (results[item._id] = results[item._id] || []).push(item)
            return results
        }, {})
    })

    const twoOptionAlertHandler = () => {
        //function to make two option alert
        Alert.alert(
          //title
          'Hello',
          //body
          'You Are Not Logged!!. Please Login First.',
          [
            { text: 'Login', onPress: () => navigation.navigate('Auth') },
            {
              text: 'Cancel',
              onPress: () => navigation.goBack(),
              style: 'cancel',
            },
          ],
          { cancelable: false }
          //clicking out side of alert will not cancel
        );
      };

    async function handleOrder() {
        try {
            if(cartData?.user!==null && cartData?.restaurant!==undefined && cartData.products!==[]){
                let res = await fetch(`https://restaurant-api-j6n4.onrender.com/customer/order`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(cartData)
                })
    
                let data = await res.json()
                delCartItems()
                navigation.navigate('Order')
            }else{
                
                twoOptionAlertHandler()
                
            }

        }
        catch (err) {
            console.log(err)
        }
    }

    const cartData = {
        user: userInfo?.id,
        restaurant: items[0]?.restaurant,
        products: Object.entries(groupedItems)?.map(([key, items])=>{
            return {product: key, orderedQuantity: items.length}
        })
    }
    console.log(cartData)


    if(items.length===0){
        navigation.goBack()
    }

    return (
        <SafeAreaView className='flex-1'>
            <View className='flex-1'>
                <View className='items-center py-2 bg-white justify-center shadow-sm'>
                    <View>
                        <Text className='text-lg font-bold text-center'>Cart</Text>
                        <Text className='text-gray-400 text-center'>{items[0]?.resName}</Text>
                    </View>
                    <View className='absolute right-6'>
                        <TouchableOpacity
                            onPress={navigation.goBack}
                        >
                            <XCircleIcon color='lightblue' size={40} />
                        </TouchableOpacity>
                    </View>
                </View>
                <View className='flex-row items-center justify-between my-6 p-4 bg-white'>
                    <Image
                        source={{
                            uri: 'https://links.papareact.com/wru'
                        }}
                        className='h-7 w-7 bg-gray-300 p-4 rounded-full'
                    />
                    <Text className='flex-1 px-2'>Deliver in 50-70 min</Text>
                    <TouchableOpacity>
                        <Text className='text-blue-400'>Change</Text>
                    </TouchableOpacity>
                </View>

                <ScrollView className='divide-y divide-gray-200'>
                    {Object.entries(groupedItems)?.map(([key, items]) => {
                        return (
                            <View key={key} className='flex-row p-4 space-x-2 items-center bg-white'>
                                <Text className='text-gray-400'>{items.length} x</Text>
                                <Image
                                    source={{ uri: items[0]?.img }}
                                    className='h-12 w-12 rounded-full'
                                />
                                <Text className='flex-1'>{items[0]?.name}</Text>
                                <Text className='text-gray-500'>
                                    <Currency quantity={items[0]?.price} currency='INR' />
                                </Text>
                                <TouchableOpacity
                                    className='text-red-600'
                                    onPress={() => { decrementItem(key) }}
                                >
                                    <TrashIcon color='red' size={18} />
                                </TouchableOpacity>
                            </View>
                        )
                    })}
                </ScrollView>

                <View className='p-4 bg-white mt-5 space-y-4'>
                    <View className='flex-row justify-between'>
                        <Text className='text-gray-400'>Subtotal</Text>
                        <Text className='text-gray-400'>
                            <Currency quantity={totalPrice} currency='INR' />
                        </Text>
                    </View>
                    <View className='flex-row justify-between'>
                        <Text className='text-gray-400'>Delivery Fees</Text>
                        <Text className='text-gray-400'>
                            <Currency quantity={25} currency='INR' />
                        </Text>
                    </View>
                    <View className='flex-row justify-between'>
                        <Text className='font-extrabold'>Order Total</Text>
                        <Text className='font-extrabold'>
                            <Currency quantity={totalPrice + 25} currency='INR' />
                        </Text>
                    </View>
                    <TouchableOpacity
                        className='rounded-lg bg-blue-400 p-4'
                        onPress={handleOrder}
                    >
                        <Text className='text-white font-extrabold text-center'>Place Order</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})