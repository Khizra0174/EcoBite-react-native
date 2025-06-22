import { Text, View } from "react-native";

export default function Checkout({route}:{route:{params:{total:number}}}){
    const totalAmount = route.params;
   return(
     <View>
        <Text>Chechout here total:{totalAmount.total}</Text>
    </View>
   );
}