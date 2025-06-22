import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function OrderSummary({navigation,route}:{navigation:any,route:any}){
    const {cartItems, totalAmount} = route.params;
   return(
     <View style={styles.container}>
        <View style={[styles.ThankYouNote,styles.row]}>
            <View style={{width:"50%"}}>
                <Text style={styles.boldText}><Text style={{color:'#53B175'}}>ThankYou</Text> for your order</Text>
                <Text>Estimated Delivary: 27 June</Text>
            </View>
            <Image source={require("../../assets/images/orderSummaryImage.jpg")} style={styles.ThankNoteImage}/>
        </View>
        <TouchableOpacity onPress={()=>navigation.navigate("index")} style={styles.homeScreenBtn}>
            <Text style={styles.homeScreenBtnText}>Continue Shopping</Text>
        </TouchableOpacity>
    </View>
   );
}

const styles = StyleSheet.create({
    container:{
        padding:"5%",
        flex:1,
        backgroundColor:'white'
    },
    ThankYouNote:{
        borderBottomWidth: 1,
        borderColor: '#E2E2E2',
        paddingVertical:20
    },
    ThankNoteImage:{
        height:100,
        width:"50%"
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 15,
    },
     boldText: { 
        color: 'black', 
        fontWeight: 'bold',
        fontSize:24,
        marginBottom:15
    },
    homeScreenBtn: {
        marginTop: 25,
        backgroundColor: '#53B175',
        paddingVertical: 15,
        borderRadius: 20,
        alignItems: 'center',
    },
    homeScreenBtnText: { 
        color: 'white', 
        fontSize: 16, 
        fontWeight: 'bold' 
    },
})