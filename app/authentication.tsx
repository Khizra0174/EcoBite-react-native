import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function AuthScreen() {
    const router = useRouter();

    return (
        <ImageBackground
            source={require('../assets/images/authBackground.jpg')} // replace with your image path
            style={styles.background}
            resizeMode="cover"
        >
            <View style={styles.overlay}>
                <Text style={styles.heading}>Enter your details</Text>

                <Text style={styles.label}>Name</Text>
                <TextInput style={styles.input} placeholder="Enter your name" placeholderTextColor="#999" />

                <Text style={styles.label}>Mobile Number</Text>
                <View style={styles.rowInput}>
                    <Text style={styles.countryCode}>+92</Text>
                    <TextInput
                        style={styles.flexInput}
                        placeholder="Enter your mobile number"
                        placeholderTextColor="#999"
                        keyboardType="numeric"
                    />
                </View>

                <TouchableOpacity style={styles.button} onPress={() => router.push('homepage')}>
                    <Feather name="chevron-right" size={28} color="white" />
                </TouchableOpacity>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(255,255,255)', // translucent white overlay
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    heading: {
        fontSize: 24,
        fontWeight: '600',
        marginBottom: 40,
        textAlign: 'center',
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
        marginTop: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#f9f9f9',
    },
    rowInput: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 12,
        backgroundColor: '#f9f9f9',
    },
    countryCode: {
        fontSize: 16,
        marginRight: 8,
        color: '#000',
    },
    flexInput: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 16,
    },
    button: {
        backgroundColor: 'green',
        borderRadius: 100,
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        bottom: 40,
        right: 24,
        elevation: 5, // optional: adds shadow on Android
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
    },
    buttonText: {
        color: 'white',
        fontSize: 24,
    },
});