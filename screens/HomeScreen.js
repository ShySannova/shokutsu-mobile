import { SafeAreaView, View, StyleSheet, Text, StatusBar, TextInput, ScrollView, TouchableOpacity } from 'react-native'
import React, { useLayoutEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { UserIcon, MagnifyingGlassIcon, AdjustmentsVerticalIcon, ChevronDownIcon, ChevronUpIcon } from 'react-native-heroicons/outline'
import Restaurants from '../components/Restaurants'
import Categories from '../components/Categories'
import { useCustomContext } from '../hooks/useAuthCart'

export default function HomeScreen() {

    const { userInfo } = useCustomContext()

    const { removeUser } = useCustomContext()

    const navigation = useNavigation();

    const [dropDown, setDropDown] = useState(false)



    useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: false,
        })
    }, [])

    return (
        <>
            <StatusBar hidden={true} />
            <SafeAreaView className='bg-white p-3'>
                <View className='flex-row justify-between h-auto'>
                    <Text className='text-blue-500 font-bold text-lg tracking-widest'>Shokutsu</Text>
                    {userInfo?.name ? (
                        <TouchableOpacity className='flex-row items-center' onPress={() => {
                            setDropDown(!dropDown)
                        }}>
                            <Text className='font-bold text-lg tracking-widest'>{userInfo?.name}</Text>
                            {!dropDown
                                ? <ChevronDownIcon color='gray' size={16} />
                                : <ChevronUpIcon color='gray' size={16} />
                            }
                        </TouchableOpacity>
                    ) :
                        <TouchableOpacity onPress={() => { navigation.navigate('Auth') }}>
                            <UserIcon color='gray' />
                        </TouchableOpacity>
                    }
                </View>
                {dropDown &&

                    <>
                    <View className='flex-row justify-end'>
                        <TouchableOpacity
                        className='my-2 items-center justify-center'
                        onPress={()=>{navigation.navigate('Order')}}
                        >
                            <Text className='text-blue-500 underline font-semibold'>Orders</Text>
                        </TouchableOpacity>
                    </View>
                    <TouchableOpacity
                        className='bg-blue-500 py-2 rounded-lg my-2'
                        onPress={() => {
                            setDropDown(false)
                            removeUser()
                        }}
                    >
                        <Text className='text-white text-center text-lg font-extrabold'>
                            Logout
                        </Text>
                    </TouchableOpacity>
                    </>
                }
                <View className='flex-row items-center justify-between space-x-2 pt-2'>
                    <View className='flex-row flex-1 items-center bg-gray-200 p-3'>
                        <MagnifyingGlassIcon color='gray' size={20} />
                        <TextInput
                            className='flex-grow px-2'
                            placeholder='Restaurants and cuisions'
                            keyboardType='default'
                        />
                    </View>
                    <AdjustmentsVerticalIcon color='gray' />
                </View>
            </SafeAreaView>
            <ScrollView className='py-2'>
                <Categories />
                <Restaurants />
            </ScrollView>
        </>
    )
}

const styles = StyleSheet.create({
})