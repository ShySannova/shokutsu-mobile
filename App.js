import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthCartProvider from './hooks/useAuthCart';
import Auth from './screens/Auth';
import Cart from './screens/Cart';
import HomeScreen from './screens/HomeScreen';
import Menu from './screens/Menu';
import Order from './screens/Order';
import Payment from './screens/Payment';



const Stack = createNativeStackNavigator()


export default function App() {
    return (
        <NavigationContainer>
            <AuthCartProvider>
                    <Stack.Navigator>
                        <Stack.Screen name='Home' component={HomeScreen} />
                        <Stack.Screen name='Menu' component={Menu} />
                        <Stack.Screen name='Auth' component={Auth} options={{ presentation: 'modal', animation: 'slide_from_left', headerShown: false }} />
                        <Stack.Screen name='Cart' component={Cart} options={{ presentation: 'modal', animation: 'slide_from_bottom', headerShown: false }} />
                        <Stack.Screen name='Order' component={Order} options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom', headerShown: false }} />
                        <Stack.Screen name='Payment' component={Payment} options={{ presentation: 'modal', animation: 'slide_from_bottom', headerShown: false }} />
                        
                    </Stack.Navigator>
            </AuthCartProvider>
        </NavigationContainer>
    );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });
