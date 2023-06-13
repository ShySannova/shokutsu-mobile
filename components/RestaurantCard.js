import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { StarIcon } from 'react-native-heroicons/solid';
import { useNavigation } from '@react-navigation/native';

export default function RestaurantCard({item}) {
    const navigation = useNavigation();
   
    return(
        <TouchableOpacity 
            onPress={()=>{
                navigation.navigate('Menu',{item})
            }}
            className='p-2 w-72 aspect-auto mr-2 rounded-lg border border-gray-300'
        >
            <View className='w-full h-36'>
                <Image className='w-full h-full rounded-lg' source={{uri:item?.img}}/>
            </View>
            <View className=''>
                <View className='flex-row justify-between my-2'>
                    <Text>{item?.name}</Text>
                    <View className='flex-row items-center'>
                        <Text>4.2</Text>
                        <StarIcon color='gold'/>
                    </View>
                </View>
                <View>
                    <Text className='text-xs'>{(item?.tags).substring(0,44)}...</Text>
                    <Text>Open Hours : {item?.timing?.open}a.m - {item?.timing?.closed}p.m</Text>
                </View>
            </View>
        </TouchableOpacity>   
    )          
  
}