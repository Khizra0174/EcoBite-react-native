import { useRouter } from 'expo-router';
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function WelcomeScreen({ navigation } : {navigation:any}){
  const router = useRouter();
  return (
    <ImageBackground style={styles.backGroundImageContainer} source={require('../assets/images/backimage.jpg')}  resizeMode="cover">
      <View style={styles.overLayContainer}>
        <Image source={require('../assets/images/welcomePageCarrotImage.png')} style={styles.logoImageContainer}/>
        <Text style={styles.headingContainer}>Welcome</Text>
        <Text style={styles.headingContainer}>to Our Store</Text>

        
        <Text style={styles.textContainer}>Get your Grocery in as fast as in one hour</Text>
        <TouchableOpacity
          onPress={() => router.push('authentication')} style={styles.buttonStyle}>
            <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};


const styles = StyleSheet.create({
  backGroundImageContainer:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    width: '100%',
    height: '100%',
  },
  overLayContainer:{
    position:'absolute',
    top:0,
    bottom:0,
    right:0,
    left:0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent:'flex-end',
    paddingBottom:"5%"
  },
  logoImageContainer:{
    width: 50,
    height: 50,
    marginBottom: 10
  },
  headingContainer:{
    fontSize:40,
    fontWeight:'400',
    color:'white',
    textAlign: 'center'
  },
  linerContainer:{
    height:2,
    backgroundColor:'white',
    width:100,
    marginBottom:10
  },
  textContainer:{
    fontSize:16,
    paddingVertical: 20,
    color:'white'
  },
  buttonStyle:{
    backgroundColor:'#53B175',
    padding:15,
    alignItems:'center',
    borderColor:'#53B175',
    borderWidth:1,
    height: 55,
    borderRadius:20,
    width:'90%',
    margin:10
  },
  buttonText:{
    fontSize: 16,
    color:'white'
  }
})