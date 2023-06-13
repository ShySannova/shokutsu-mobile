import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CategoryCard from './CategoryCard'

 let cate = [
    {
        title: 'biryani',
        img: 'https://b.zmtcdn.com/data/dish_images/d19a31d42d5913ff129cafd7cec772f81639737697.png'
    },
    {
        title: 'pizza',
        img: 'https://b.zmtcdn.com/data/o2_assets/d0bd7c9405ac87f6aa65e31fe55800941632716575.png'
    },
    {
        title: 'momos',
        img: 'https://b.zmtcdn.com/data/o2_assets/5dbdb72a48cf3192830232f6853735301632716604.png'
    },
    {
        title: 'burger',
        img: 'https://b.zmtcdn.com/data/dish_images/ccb7dc2ba2b054419f805da7f05704471634886169.png'
    },
    {
        title: 'rolls',
        img: 'https://b.zmtcdn.com/data/dish_images/c2f22c42f7ba90d81440a88449f4e5891634806087.png'
    },
    {
        title: 'chicken',
        img: 'https://b.zmtcdn.com/data/dish_images/197987b7ebcd1ee08f8c25ea4e77e20f1634731334.png'
    },
    {
        title: 'chowmein',
        img: 'https://b.zmtcdn.com/data/dish_images/91c554bcbbab049353a8808fc970e3b31615960315.png'
    },
    {
        title: 'thali',
        img: 'https://b.zmtcdn.com/data/o2_assets/52eb9796bb9bcf0eba64c643349e97211634401116.png'
    },
    {
        title: 'dosa',
        img: 'https://b.zmtcdn.com/data/o2_assets/8dc39742916ddc369ebeb91928391b931632716660.png'
    },
    {
        title: 'fries',
        img: 'https://b.zmtcdn.com/data/o2_assets/13bdf0d4c96d44e6ddb21fedde0fe4081632716661.png'
    },
    {
        title: 'cake',
        img: 'https://b.zmtcdn.com/data/dish_images/d5ab931c8c239271de45e1c159af94311634805744.png'
    },
    {
        title: 'sandwich',
        img: 'https://b.zmtcdn.com/data/o2_assets/fc641efbb73b10484257f295ef0b9b981634401116.png'
    },
    
 ]

export default function Categories() {

    const [data, setData]= useState(cate)

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className='bg-gray-200 py-2 px-2'
        >
            {data?.map((item,index)=>{
                return(
                    <CategoryCard item={item} key={index}/>
                )
            })}
        </ScrollView>
    )
}

const styles = StyleSheet.create({})