import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function Cart({navigation}:{navigation:any}) {
  const images = {
    bellPepper: require('../../assets/images/bell_pepper_red.png'),
    EggChicken: require('../../assets/images/egg_Chicken_red.png'),
    Banana: require('../../assets/images/banana.png'),
    Ginger: require('../../assets/images/ginger.png'),
  };

  const cartItems=[
    {id:'1',imagePath:'bellPepper',name:"Bell Pepper Red",quantity:1,unitPrice:4.99,minimumAmount:"1kg"},
    {id:'2',imagePath:'EggChicken',name:"Egg Chicken Red",quantity:1,unitPrice:1.99,minimumAmount:"4pcs"},
    {id:'3',imagePath:'Banana',name:"Organic Bananas",quantity:1,unitPrice:3,minimumAmount:"12kg"},
    {id:'4',imagePath:'Ginger',name:"Ginger",quantity:1,unitPrice:2.99,minimumAmount:"250gm"},    
  ]
  const renderItem = ({item})=>{
    return(
      <View style={styles.cartItemContainer}>
      <Image source={images[item.imagePath]} style={styles.imageContainer}/>
      <View style={styles.cartWrittenContainer}>
        <View style={styles.cartContentHorizontalAlignment}>
          <View>
            <Text style={styles.cartItemNameStyle}>{item.name}</Text>
            <Text>{item.minimumAmount}, price</Text>
          </View>
          <TouchableOpacity>+</TouchableOpacity>
        </View>
        <View style={styles.cartContentHorizontalAlignment}>
          <View style={{flex:1,flexDirection:'row'}}>
            <View style={styles.quantityChangerContainer}><Text style={{color:'#E2E2E2'}}>-</Text></View>
            {item.quantity}
            <View style={styles.quantityChangerContainer}><Text style={{color:"#53B175"}}>+</Text></View>
          </View>
          <Text>${item.unitPrice}</Text>
        </View>
      </View>
    </View>
    );
  }
  return (
    <View style={styles.container}>
      <View style={styles.pageHeading}>
        <Text style={styles.pageHeadingText}>My Cart</Text>
      </View>
      <FlatList 
      data={cartItems}
      renderItem={renderItem}
      keyExtractor={item=>item.id}
      initialNumToRender={4}
      maxToRenderPerBatch={4}
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity
                  onPress={() => navigation.navigate("(tabs)")} style={styles.buttonStyle}>
                    <Text style={styles.buttonText}>Go to Checkout</Text>
                </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container:{
      flex:1,
      paddingVertical:"5%",
         backgroundColor:'white'
    },
    pageHeading:{
      alignItems:'center',
      height:'9%',
      borderBottomWidth:1,
      borderColor:'#E2E2E2'
    },
    pageHeadingText:{
      fontWeight:'700',
      fontSize:20,
      paddingHorizontal:'5%'
    },
    cartItemContainer:{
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
    cartWrittenContainer:{
      flex:1,
      paddingLeft:"5%"
    },
    cartContentHorizontalAlignment:{
      flex:1,
      flexDirection:'row',
      justifyContent:'space-between'
    },
    cartItemNameStyle:{
      fontWeight:'bold'
    },
    quantityChangerContainer:{
      borderWidth:1,
      borderColor:'#E2E2E2',
      padding:5
    },
    buttonContainer:{
      alignItems:'center',
      paddingHorizontal:"5%",
      paddingTop:"5%"
    },
    buttonStyle:{
    backgroundColor:'#53B175',
    padding:15,
    alignItems:'center',
    borderColor:'#53B175',
    borderWidth:1,
    height: 55,
    borderRadius:20,
    width:'100%',
  },
  buttonText:{
    fontSize: 16,
    fontWeight:'500',
    color:'white'
  }
});