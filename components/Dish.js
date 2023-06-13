import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { MinusCircleIcon, PlusCircleIcon } from 'react-native-heroicons/solid'
import { cartItemWithId, useCustomContext } from '../hooks/useAuthCart'


export default function Dish({ item , resName}) {

  const { name, desc, img, price, _id, restaurant} = item

  const [isExpanded, setIsExpanded] = useState(false)
  const [isCardExpanded, setIsCardExpanded] = useState(false)

  const { addDish, resetCart, decrementItem , items } = useCustomContext()

  const quantity = cartItemWithId(items, _id)

  return (
    <TouchableOpacity
      className='flex-row justify-between bg-white mb-2 px-3 py-2'
      onPress={() => {
        setIsCardExpanded(!isCardExpanded)
      }}
    >
      <View className='w-4/5'>
        <Text>{item?.name}</Text>
        <Text className='text-gray-500'> Desc :
          {isExpanded
            ? (item?.desc)
            : (`${(item?.desc).substring(0, 25)}...`)
          }
        </Text>
        <TouchableOpacity className='self-end mr-4' onPress={() => { setIsExpanded(!isExpanded) }}>
          <Text className='text-blue-400'>
            {isExpanded
              ? `[less]`
              : `[more]`
            }
          </Text>
        </TouchableOpacity>
        {
          isCardExpanded &&
          <View className='flex-row space-x-3 items-center'>
            <TouchableOpacity 
              disabled={!quantity.length}
              onPress={() => { decrementItem(_id)}}
            >
              <MinusCircleIcon size={26}
                color={!quantity.length?'lightgray':'lightblue'}
              />
            </TouchableOpacity>
            <Text>{quantity?.length}</Text>
            <TouchableOpacity
              onPress={() => {
                addDish({ name, desc, img, price, _id, restaurant, resName })
              }}>
              <PlusCircleIcon size={26} color='lightblue' />
            </TouchableOpacity>

            {quantity.length>0 &&
              <TouchableOpacity onPress={() => {
                resetCart(_id)
              }}>
                <Text className='text-blue-400'>reset</Text>
              </TouchableOpacity>}
          </View>
        }
      </View>
      <View className='w-1/5'>
        <Image className='w-20 aspect-square' source={{ uri: item?.img }} />
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({})