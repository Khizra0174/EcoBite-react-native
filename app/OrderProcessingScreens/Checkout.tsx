import { Text, TouchableOpacity, View } from "react-native";

export default function Checkout({navigation}:{navigation:any}){
    const totalAmount = 10;{/*route.params*/}
   return(
     <View>
        <Text>Chechout here total:{totalAmount}</Text>
        <TouchableOpacity onPress={()=>navigation.navigate("OrderAcceptance")}><Text>Move to complete order</Text></TouchableOpacity>
    </View>
   );
}