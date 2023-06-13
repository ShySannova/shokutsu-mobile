import { Alert, Keyboard, KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import React, { useState } from 'react'
import Login from '../components/Login'
import { ImageBackground } from 'react-native'

export default function Auth() {
    const [isLoginShown, setisLoginShown] = useState(true)
    let data = {}


    function signUp() {
        fetch(`https://restaurant-api-j6n4.onrender.com/customer/signup`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
            .then((res) => {
                return res.json()
            })
            .then((data) => {
                // console.log(data)
                if (data?.success === true) {
                    Alert.alert('You have been successfully registered')
                    setisLoginShown(true)
                    return;
                }
            })
            .catch((error) => {
                console.log(error)
            })
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ImageBackground source={require('../assets/authb.jpg')} resizeMode="cover" className='h-full'>

                <View>
                    <StatusBar hidden={true} />
                    <View className='flex-row space-x-1'>
                        <TouchableOpacity className='flex-1 p-3 bg-white items-center' onPress={() => {
                            setisLoginShown(true)
                        }}>
                            <Text className={`text-lg ${isLoginShown ? 'text-black' : 'text-blue-600'}`}>Login</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className='flex-1 p-3 bg-white items-center' onPress={() => {
                            setisLoginShown(false)
                        }}>
                            <Text className={`text-lg ${!isLoginShown ? 'text-black' : 'text-blue-600'}`}>Register</Text>
                        </TouchableOpacity>
                    </View>

                    <SafeAreaView>
                        {
                            isLoginShown
                                ? <Login />
                                : <View className='justify-center h-full'>
                                <View className='-translate-y-[50px]' >
                    
                                    <View className='bg-gray-200 p-3 mb-4'>
                                        <TextInput placeholder='Full Name' onChangeText={newText => data.name = newText} />
                                    </View>
                    
                                    <View className='bg-gray-200 p-3 mb-4'>
                                        <TextInput placeholder='Enter Your Email' onChangeText={newText => data.email = newText} />
                                    </View>
                    
                                    <View className='bg-gray-200 p-3 mb-4'>
                                        <TextInput placeholder='Phone No.' onChangeText={newText => data.contact = newText} />
                                    </View>
                    
                                    <View className='bg-gray-200 p-3 mb-4'>
                                        <TextInput placeholder='Password' onChangeText={newText => data.password = newText} />
                                    </View>
                    
                                    <TouchableOpacity
                                        className={`bg-blue-400 p-3 items-center justify-center`}
                                        onPress={() => { signUp() }}
                                    >
                                        <Text className='uppercase text-white font-bold tracking-wider'>Register</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        }
                    </SafeAreaView>

                </View>
            </ImageBackground>
            </TouchableWithoutFeedback>




        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
})