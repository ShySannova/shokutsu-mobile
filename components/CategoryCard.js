import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

export default function CategoryCard({item}) {
  return (
    <View className='items-center'>
        <View className='w-24 aspect-square rounded-full overflow-hidden mx-1'>
        <Image className='w-full h-full' source={{uri:item?.img}}/>
        </View>
        <Text className='capitalize'>{item?.title}</Text>
    </View>
  )
}

const styles = StyleSheet.create({})