import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
const images = {
    bellPepper: require('../../assets/images/bell_pepper_red.png'),
    EggChicken: require('../../assets/images/egg_Chicken_red.png'),
    Banana: require('../../assets/images/banana.png'),
    Ginger: require('../../assets/images/ginger.png'),
  };


export default function OrderSummary({navigation,route}:{navigation:any,route:any}){
    const {cartItems, totalAmount} = route.params;

    const renderItem = ({item}:{item:any})=>{
        return(
            <View style={styles.orderItemContainer}>
                <Image source={images[item.imagePath]} style={styles.imageContainer}/>
                <View style={styles.orderWrittenContainer}>

                    <View style={{marginBottom:'8%',}}>
                        <Text style={styles.cartItemNameStyle}>{item.name}</Text>
                        <Text style={styles.cartItemMinimumAmountStyle}>{item.minimumAmount}, price</Text>
                    </View>

                    <View style={styles.orderSecondContentHorizontalAlignment}>
                        <Text style={{color:"#7C7C7C",fontSize:14}}>Qty:{item.quantity}</Text>
                        <Text style={{fontWeight:'500',fontSize:14}}>${(item.unitPrice*item.quantity).toFixed(2)}</Text>
                    </View>

                </View>
            </View>
        );
    }

   return(
     <View style={styles.container}>
        <View style={[styles.ThankYouNote,styles.row]}>
            <View style={{width:"50%"}}>
                <Text style={styles.boldText}><Text style={{color:'#53B175'}}>ThankYou</Text> for your order</Text>
                <Text>Estimated Delivary: 27 June</Text>
            </View>
            <Image source={require("../../assets/images/orderSummaryImage.jpg")} style={styles.ThankNoteImage}/>
        </View>
        <Text style={{ fontWeight: 'bold', marginVertical: 20,fontSize:15 }}>Items Ordered:</Text>
      <FlatList 
            data={cartItems}
            renderItem={renderItem}
            keyExtractor={item=>item.id}
            initialNumToRender={4}
            maxToRenderPerBatch={4}
         />

      <View style={styles.row}>
        <Text style={{fontWeight:'bold',fontSize:15}}>Total Amount: </Text>
        <Text style={{fontWeight:'bold',fontSize:15}}>${totalAmount}</Text>
        </View>
        <TouchableOpacity onPress={()=>navigation.navigate("homepage")} style={styles.homeScreenBtn}>
            <Text style={styles.homeScreenBtnText}>Continue Shopping</Text>
        </TouchableOpacity>
    </View>
   );
}

const styles = StyleSheet.create({
    orderItemContainer:{
      flex:1,
      flexDirection:'row',
      marginHorizontal:"5%",
      borderBottomWidth:1,
      borderColor:'#E2E2E2',
      paddingVertical:"3%",
      marginBottom:"2%"
    },
    imageContainer:{
      width:90,
      height:90,
    },
    orderWrittenContainer:{
      flex:1,
      paddingLeft:"5%"
    },
    orderSecondContentHorizontalAlignment:{
      flex:1,
      flexDirection:'row',
      justifyContent:'space-between',
      marginBottom:'8%',
      alignItems:'center'
    },
    cartItemNameStyle:{
      fontWeight:'bold',
      fontSize:16
    },
    cartItemMinimumAmountStyle:{
      color:"#7C7C7C"
    },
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