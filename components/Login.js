import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, SafeAreaView, StatusBar} from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import { useCustomContext } from '../hooks/useAuthCart';

export default function Login() {

    const navigation = useNavigation();

    const {addUser}=useCustomContext()

    let data = {}

    const handleClick = async() => {
        try{
            const res = await fetch(`https://restaurant-api-j6n4.onrender.com/customer/signin`,{
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            })
            const user = await res.json();
            if(user.status===200){
                console.log(user?.user?.name, user?.user?._id)
                addUser({id:user?.user?._id, name: user?.user?.name})
                navigation.navigate('Home')
            }else{
                console.log(currentUser?.message||'something went wrong')
            }
        }
        catch(err){
            console.error(err)
        }
    };



    return (
        <View className='justify-center h-full'>
            <View className='-translate-y-[50px]' >
                <View className='bg-gray-200 p-3 mb-4'>
                    <TextInput placeholder='Enter Your Email' onChangeText={newText=>data.email=newText}/>
                </View>

                <View className='bg-gray-200 p-3 mb-4'>
                    <TextInput placeholder='Enter Password' onChangeText={newText=>data.password=newText}/>
                </View>

                <TouchableOpacity className='bg-blue-400 p-3 items-center justify-center' onPress={
                    handleClick
                }>
                    <Text className='uppercase text-white font-bold tracking-wider'>Login</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
})