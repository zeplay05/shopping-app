import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import UserProfile from './pages/UserProfile';
import { NavigationContainer } from "@react-navigation/native";
import MainPage from './pages/MainPage';
import ProductDetail from './pages/ProductDetail';
import ShoppingCart from './pages/ShoppingCart';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator()

export default function App() {

  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: '#9ca3af',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
          height: 70,
          paddingBottom: 8,
          paddingTop: 8
        }
      }}>
        <Tab.Screen name="Home" options={{
          title: 'หน้าหลัก', headerShown: false, tabBarIcon: ({ color, size }) => (
            <span style={{ fontSize: size, color }}>🏠</span>
          )
        }}>
          {() => (
            <Stack.Navigator
              screenOptions={{
                headerStyle: {
                  backgroundColor: '#3b82f6',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                  fontWeight: 'bold',
                }
              }}>
              <Stack.Screen name="MainPage" component={MainPage} />
              <Stack.Screen name="ProductDetail" component={ProductDetail} />
            </Stack.Navigator>
          )}
        </Tab.Screen>
        <Tab.Screen name="Cart" component={ShoppingCart} options={{
          title: 'ตะกร้า', headerTitle: "Cart", tabBarIcon: ({ color, size }) => (
            <span style={{ fontSize: size, color }}>🛒</span>
          ),
          tabBarBadge: 10
        }} />

        <Tab.Screen name="Profile" component={UserProfile} options={{
          title: 'โปรไฟล์', headerTitle: "Profile", tabBarIcon: ({ color, size }) => (
            <span style={{ fontSize: size, color }}>👤</span>
          )
        }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}