import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import screens
import LoginScreen from './app/Login';
import HomeScreen from './app/Home';
import ProductScreen from './app/Product2';
import UsersScreen from './app/Users2';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerTitle: 'Welcome' }}
        />
        <Stack.Screen 
          name="Product" 
          component={ProductScreen} 
          options={{ headerTitle: 'Products' }}
        />
        <Stack.Screen 
          name="Users" 
          component={UsersScreen} 
          options={{ headerTitle: 'Users' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}



// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Login">
//         <Stack.Screen 
//           name="Login" 
//           component={LoginScreen} 
//           options={{ headerShown: false }}
//         />
//         <Stack.Screen 
//           name="Home" 
//           component={HomeScreen} 
//           options={{ headerTitle: 'Welcome Home' }}
//         />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }
