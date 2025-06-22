import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import Cart from '../OrderProcessingScreens/Cart';
import Checkout from '../OrderProcessingScreens/Checkout';
import OrderAcceptance from '../OrderProcessingScreens/orderAcceptanceScreen';
import OrderSummary from '../OrderProcessingScreens/orderSummaryScreen';

const Stack = createNativeStackNavigator();

export default function OrderNavigator(){
  return(
    <Stack.Navigator initialRouteName='Cart'>
    <Stack.Screen name="Cart" component={Cart} options={{headerShown:false}}/>
    <Stack.Screen name="Checkout" component={Checkout}/>
    <Stack.Screen name="OrderAcceptance" component={OrderAcceptance}/>
    <Stack.Screen name="OrderSummary" component={OrderSummary} options={{title:"Order Summary"}}/>
  </Stack.Navigator>
  );
}