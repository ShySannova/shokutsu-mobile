import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { XCircleIcon } from 'react-native-heroicons/solid'

export default function Payment() {
    const navigation = useNavigation()
    return (
        <SafeAreaView className='flex-1'>

            <View className='items-center py-4 bg-white justify-center shadow-sm'>
                <View>
                    <Text className='text-lg font-bold text-center'>Payment</Text>
                </View>
                <View className='absolute right-6'>
                    <TouchableOpacity
                        onPress={navigation.goBack}
                    >
                        <XCircleIcon color='lightblue' size={40} />
                    </TouchableOpacity>
                </View>
            </View>
            <View className='flex-1 justify-center items-center bg-blue-100'>
                <Text>Payment Yet To Be Integrated</Text>
                <Text>Stay Tuned...</Text>
                <Text>Thank You All For The Support :)</Text>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})