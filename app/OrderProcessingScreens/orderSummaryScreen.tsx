import { Text, TouchableOpacity, View } from "react-native";

export default function OrderSummary({navigation}:{navigation:any}){
    const totalAmount = 10;{/*route.params*/}
   return(
     <View>
        <Text>Order summary</Text>
        <TouchableOpacity onPress={()=>navigation.navigate("index")}><Text>Move to Home</Text></TouchableOpacity>
    </View>
   );
}