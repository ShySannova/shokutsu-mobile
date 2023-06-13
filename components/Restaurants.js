import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState, useEffect } from 'react'
import RestaurantCard from './RestaurantCard'

export default function Restaurants() {
    const [data, setData] = useState(null);
    async function getRestaurants() {
        try {
            const res = await fetch(`https://restaurant-api-j6n4.onrender.com/restaurant/all`)
            const data = await res.json();
            setData(data.data)
            console.log(data)
        }
        catch (err) {
            console.error(err)
        }
    }
    useEffect(() => {

        getRestaurants()
    }, [])
    return (
        !data?
        <>
            <View className='px-2 mt-3 py-4 flex-grow'>
                <Text className='capitalize font-bold'>Top Restaurants</Text>
                    <ScrollView
                        className='py-1'
                        horizontal
                        showsHorizontalScrollIndicator={false}
                    >
                        {[...Array(9).keys()].map(i=>{

                            return (
                                <View key={i} className='bg-gray-400 rounded-lg w-60 h-32 ml-4 mt-2 justify-center'>
                                    <Text className='self-center'>Loading...</Text>
                                </View>
                            )
                        })}
                        
                    </ScrollView>
            </View>
            <View className='px-2 mt-3 py-4 flex-grow'>
                <Text className='capitalize font-bold'>Recommended Restaurants</Text>
                    <ScrollView
                        className='py-1'
                        horizontal
                        showsHorizontalScrollIndicator={false}
                    >
                        {[...Array(9).keys()].map(i=>{

                            return (
                                <View key={i} className='bg-gray-400 rounded-lg w-60 h-32 ml-4 mt-2 justify-center'>
                                    <Text className='self-center'>Loading...</Text>
                                </View>
                            )
                        })}
                        
                    </ScrollView>
            </View>
        </>
        :
        <>
            <View className='px-2 mt-3 py-4'>
                <Text className='capitalize font-bold'>Top Restaurants</Text>
                <ScrollView
                    className='py-1'
                    horizontal
                    showsHorizontalScrollIndicator={false}
                >
                    {data && data?.map((item,index)=>{
                        return(
                            <RestaurantCard item={item} key={index}/>
                        )
                    })}
                </ScrollView>
            </View>

            <View className='px-2 mt-3 py-4'>
                <Text className='capitalize font-bold'>Recommended Restaurants</Text>
                <ScrollView
                    className='py-1'
                    horizontal
                    showsHorizontalScrollIndicator={false}
                >
                    {data && data.reverse()?.map((item,index)=>{
                        return(
                            <RestaurantCard item={item} key={index}/>
                        )
                    })}
                </ScrollView>
            </View>
            
        </>
    )
}

const styles = StyleSheet.create({})