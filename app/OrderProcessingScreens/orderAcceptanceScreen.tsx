
import { Text, TouchableOpacity, View } from "react-native";

export default function OrderAcceptance({navigation}:{navigation:any}){
    const totalAmount = 10;{/*route.params*/}
   return(
     <View>
        <Text>Order Completed</Text>
        <TouchableOpacity onPress={()=>navigation.navigate("OrderSummary")}><Text>Move to Order Summary</Text></TouchableOpacity>
    </View>
   );
}