import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CheckoutModal from '../Components/CheckoutModel';

type CartItemTypes = {
  id:string,
  imagePath:keyof typeof images,
  name:string,
  quantity:number,
  unitPrice: number,
  minimumAmount:string
}
const initialcartItems: CartItemTypes[]= [
    {id:'1',imagePath:'bellPepper',name:"Bell Pepper Red",quantity:1,unitPrice:4.99,minimumAmount:"1kg"},
    {id:'2',imagePath:'EggChicken',name:"Egg Chicken Red",quantity:1,unitPrice:1.99,minimumAmount:"4pcs"},
    {id:'3',imagePath:'Banana',name:"Organic Bananas",quantity:1,unitPrice:3,minimumAmount:"12kg"},
    {id:'4',imagePath:'Ginger',name:"Ginger",quantity:1,unitPrice:2.99,minimumAmount:"250gm"},    
  ]

  const images = {
    bellPepper: require('../../assets/images/bell_pepper_red.png'),
    EggChicken: require('../../assets/images/egg_Chicken_red.png'),
    Banana: require('../../assets/images/banana.png'),
    Ginger: require('../../assets/images/ginger.png'),
  };

export default function Cart({navigation}:{navigation:any}) {
  const [cartItems,setCartItems] = useState(initialcartItems);
  const [showCheckout,setShowCheckOut] = useState(false);
  
  //remove items from cart
  const removeItem= (id:String)=>{
    setCartItems(items=>items.filter(item=>item.id!==id));
  }

  //Increases quantity of an item whose plus icon is pressed
  const increaseQuantity = (id:String)=>{
    setCartItems(items=>items.map((item)=>(
      item.id === id?{...item,quantity:item.quantity+1}:item
    )))
  }

  //Decrease quantity of an item whose minus icon is pressed
  const decreaseQuantity=(id:String)=>{
    setCartItems(items=>items.map((item)=>(
      item.id===id?{...item,quantity:item.quantity-1}:item
    )))
  }

  const calculatedTotalAmount=cartItems.reduce((sum,item)=>sum+(item.quantity*item.unitPrice),0).toFixed(2);

  //Function to render each item in FlatList
  const renderItem = ({item}:{item:CartItemTypes})=>{
    return(
      <View style={styles.cartItemContainer}>
      <Image source={images[item.imagePath]} style={styles.imageContainer}/>

      <View style={styles.cartWrittenContainer}>

        <View style={styles.cartFirstContentHorizontalAlignment}>
          <View>
            <Text style={styles.cartItemNameStyle}>{item.name}</Text>
            <Text style={styles.cartItemMinimumAmountStyle}>{item.minimumAmount}, price</Text>
          </View>
          <TouchableOpacity onPress={()=>removeItem(item.id)}>
            <MaterialIcons name="close" size={20} color="#7C7C7C" />
          </TouchableOpacity>
        </View>

        <View style={styles.cartSecondContentHorizontalAlignment}>

          <View style={{flex:1,flexDirection:'row',alignItems:'center'}}>
            <TouchableOpacity style={[styles.quantityChangerContainer, item.quantity===1&&styles.disableStateStyle]} 
            onPress={()=>decreaseQuantity(item.id)} disabled={item.quantity===1}
            >
              <MaterialIcons name="remove" size={20} color={item.quantity===1?'#E2E2E2':'#B3B3B3'}/>
            </TouchableOpacity>
            <Text style={{fontWeight:'500',paddingHorizontal:10,fontSize:15}}>{item.quantity}</Text>
            <TouchableOpacity style={styles.quantityChangerContainer} onPress={()=>increaseQuantity(item.id)}>
              <MaterialIcons name="add" size={20} color="#53B175"/>
            </TouchableOpacity>
          </View>

          <Text style={{fontWeight:'500',fontSize:15}}>${(item.unitPrice*item.quantity).toFixed(2)}</Text>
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
                  onPress={()=>setShowCheckOut(true)} style={styles.buttonStyle}>
                    <Text>{' '.repeat(calculatedTotalAmount.toString().length)}</Text>
                    <Text style={styles.buttonText}>Go to Checkout</Text>
                    <Text style={{color:'white',fontSize:13,backgroundColor:'#489E67',padding:3}}>${calculatedTotalAmount}</Text>
        </TouchableOpacity>
      </View>
      <CheckoutModal
        isVisible={showCheckout}
        onClose={() => setShowCheckOut(false)}
        total={Number(calculatedTotalAmount)}
        onPlaceOrder={() => {
          setShowCheckOut(false);
          navigation.navigate('OrderAcceptance',{
          cartItems,
          totalAmount: Number(calculatedTotalAmount),
          });
        }}
      />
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
    cartFirstContentHorizontalAlignment:{
      flex:1,
      flexDirection:'row',
      justifyContent:'space-between',
      marginBottom:'8%'
    },
    cartSecondContentHorizontalAlignment:{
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
    quantityChangerContainer:{
      borderWidth:1,
      borderColor:'#E2E2E2',
      padding:10,
      borderRadius:5
    },
    disableStateStyle:{
      opacity:0.4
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
    flex:1,
    flexDirection:'row',
    justifyContent:'space-between'
  },
  buttonText:{
    fontSize: 16,
    fontWeight:'500',
    color:'white'
  }
});