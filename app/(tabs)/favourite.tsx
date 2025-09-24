
import { MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type favouriteItemTypes = {
  id:string,
  imagePath:keyof typeof images,
  name:string,
  quantity:number,
  unitPrice: number,
  minimumAmount:string
}
const initialfavouriteItems: favouriteItemTypes[]= [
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

export default function Favourite({navigation}:{navigation:any}) {
  const [favouriteItems,setfavouritetItems] = useState(initialfavouriteItems);

  const renderItem = ({item}:{item:favouriteItemTypes})=>{
    return(
      <View style={styles.favouriteItemContainer}>
      <Image source={images[item.imagePath]} style={styles.imageContainer}/>

      <View style={styles.favouriteWrittenContainer}>

        <View style={styles.favouriteFirstContentHorizontalAlignment}>
          <View>
            <Text style={styles.favouriteItemNameStyle}>{item.name}</Text>
            <Text style={styles.favouriteItemMinimumAmountStyle}>{item.minimumAmount}, price</Text>
          </View>
          <View>
            <View style={{flex:1,flexDirection:'row'}}>
            <Text style={{fontWeight:'500',fontSize:15,paddingRight:5}}>${(item.unitPrice*item.quantity).toFixed(2)}</Text>
          <TouchableOpacity>
            <MaterialIcons name="arrow-forward-ios" size={20} color="#7C7C7C" />
          </TouchableOpacity>
          </View>
          </View>
        </View>
      </View>

    </View>
    );
  }


  return (
    <View style={styles.container}>
      <View style={styles.pageHeading}>
        <Text style={styles.pageHeadingText}>Favourite</Text>
      </View>
      <FlatList 
      data={favouriteItems}
      renderItem={renderItem}
      keyExtractor={item=>item.id}
      initialNumToRender={4}
      maxToRenderPerBatch={4}
      />
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.buttonStyle}>
                    
                    <Text style={styles.buttonText}>Add All To Cart</Text>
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
    favouriteItemContainer:{
      flex:1,
      flexDirection:'row',
      justifyContent:'center',
      alignItems:'center',
      marginHorizontal:"5%",
      borderBottomWidth:1,
      borderColor:'#E2E2E2',
      paddingVertical:"3%",
      marginBottom:"2%"
    },
    imageContainer:{
      width:70,
      height:70,
    },
    favouriteWrittenContainer:{
      flex:1,
      paddingLeft:"5%",
    },
    favouriteFirstContentHorizontalAlignment:{
      flex:1,
      alignItems:'center',
      flexDirection:'row',
      justifyContent:'space-between',
      marginBottom:'8%'
    },
    favouriteItemNameStyle:{
      fontWeight:'bold',
      fontSize:16
    },
    favouriteItemMinimumAmountStyle:{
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
  },
  buttonText:{
    fontSize: 16,
    fontWeight:'500',
    color:'white'
  }
});