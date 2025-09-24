
import { ImageBackground } from "expo-image";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function OrderAcceptance({navigation,route}:{navigation:any,route:any}){
   return(
    <ImageBackground style={styles.backGroundImageContainer} source={require('../../assets/images/blurBackground2.jpg')}>
        <View>
            <Image source={require('../../assets/images/orderAccepted1.gif')} style={styles.imageContainer}/>
            <View style={styles.textStyle}>
                <Text style={styles.title}>Your Order has been accepted</Text>
                <Text style={styles.subText}>Your items has been placed and is on it's way to being processed</Text>
            </View>
            <TouchableOpacity onPress={()=>navigation.navigate("OrderSummary",{
                cartItems:route.params.cartItems,totalAmount:route.params.totalAmount})} style={styles.orderSummaryBtn}>
                <Text style={styles.orderSummaryText}>Order Summary</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={()=>navigation.navigate("homepage")} style={styles.homeScreenBtn}>
                <Text style={styles.homeScreenBtnText}>Go Back Home</Text>
            </TouchableOpacity>
        </View>
    </ImageBackground>
   );
}

const styles=StyleSheet.create({
    backGroundImageContainer:{
        flex:1,
        paddingVertical:30,
        width: '100%',
        height: '100%',
    },
    imageContainer:{
        height:220,
        width:"100%",
        marginVertical:18,
    },
    textStyle:{
        padding:30
    },
    title:{
        fontWeight:'500',
        fontSize:24,
        textAlign:'center',
        paddingBottom:15
    },
    subText:{
        fontSize:14,
        textAlign:'center',
        paddingHorizontal:20,
        color:'#7C7C7C',
        marginBottom:5
    },
    orderSummaryBtn: {
        marginTop: 25,
        backgroundColor: '#53B175',
        paddingVertical: 15,
        borderRadius: 20,
        alignItems: 'center',
        marginHorizontal:"5%"
    },
    orderSummaryText: { 
        color: 'white', 
        fontSize: 16, 
        fontWeight: 'bold' 
    },
    homeScreenBtn:{
        marginTop: 10,
        paddingVertical: 15,
        borderRadius: 20,
        alignItems: 'center',
        marginHorizontal:"5%"
    },
    homeScreenBtnText:{
        fontWeight:'500',
        fontSize:16
    }
})