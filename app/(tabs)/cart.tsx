import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function Cart({navigation}:{navigation:any}) {
  return (
    <View style={styles.container}>
      <View style={styles.pageHeading}>
        <Text style={styles.pageHeadingText}>My Cart</Text>
      </View>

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
      paddingVertical:"5%"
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
    buttonContainer:{
      flex:1,
      justifyContent:'flex-end',
      alignItems:'center',
      paddingHorizontal:"5%"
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