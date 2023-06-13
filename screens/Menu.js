import { ScrollView, StyleSheet, Text, View, Image, StatusBar, TouchableOpacity } from 'react-native'
import React, { useEffect, useLayoutEffect, useState } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import { ArrowLeftIcon } from 'react-native-heroicons/outline';
import { MapPinIcon, StarIcon } from 'react-native-heroicons/solid';
import Dish from '../components/Dish';
import CartIcons from '../components/CartIcons';

export default function Menu() {
    const navigation = useNavigation();
    const [data, setData] = useState(null)
    


    async function getDish(id) {
        try {
            const res = await fetch(`https://restaurant-api-j6n4.onrender.com/product/own/${id}`)
            const data = await res.json();
            setData(data.data);
            // addDishes(data?.data);
            // console.log(data)
        }
        catch (err) {
            console.error(err)
        }
    }

    const {
        params:{
            item,
        }
    } = useRoute();

    const resName = item?.name

    useLayoutEffect(()=>{
        navigation.setOptions({
            headerShown: false,
        })
    },[])

    useEffect(()=>{
        getDish(item?._id)
    },[])

    return (
        <>
            <CartIcons/>
            <ScrollView>
                <StatusBar
                hidden={true}
                />
                <View className='relative'>
                    <Image
                        source={{uri:item?.img}}
                        className='w-full h-36'
                    />
                    <TouchableOpacity 
                        className='absolute top-4 left-4 bg-white shadow-xl shadow-black p-1 rounded-full'
                        onPress={navigation.goBack}
                    >
                        <ArrowLeftIcon size={20} color='gray'/>
                    </TouchableOpacity>
                </View>

                <View className='bg-white py-2 px-4'>
                    
                    <View className='mb-2 items-center'>
                        <Text>{item?.name}</Text>
                    </View>
                    <View>
                        <Text className='capitalize text-gray-500 text-xs text-center'>( {item?.tags} )</Text>
                    </View>
                    <View className='flex-row items-center justify-center space-x-3'>
                        <View className='flex-row items-center space-x-1'>
                            <StarIcon color='orange' opacity={0.4} size={20}/>
                            <Text className='leading-normal text-gray-500'>4.2</Text>
                        </View>

                        <View className='flex-row items-center space-x-1'>
                            <MapPinIcon color='gray' size={20}/>
                            <Text className='text-gray-500'>{item?.address?.line} {item?.address?.city}.</Text>
                        </View>
                    </View>
                    <View className=' flex-row justify-between mt-1'>
                        <Text className='text-gray-500'>Opening Hours</Text>
                        <Text className='text-gray-500 font-bold'>{item?.timing?.open} a.m - {item?.timing?.closed} p.m</Text>
                    </View>
                    
                </View>

                <View className='pb-32'>
                    <Text className='text-lg font-bold p-3'>Menu</Text>
                    {data?.map((item, index)=>{
                        return(
                            <Dish item={item} resName={resName} key={index}/>
                        )
                    })}
                </View>
            </ScrollView>
        </>
    )
}
