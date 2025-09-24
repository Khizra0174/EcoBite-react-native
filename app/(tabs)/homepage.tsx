import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import {
    Alert,
    FlatList,
    Image,
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import imageMap from '../utils/imageMap';

const exclusiveItems = [
    { id: '1', name: 'Organic Bananas', qty: '7pcs', price: '$4.99', image: 'banana.jpeg' },
    { id: '2', name: 'Red Apple', qty: '1kg', price: '$5.99', image: 'apple.jpeg' },
    { id: '3', name: 'Bell Pepper Red', qty: '1kg', price: '$6.49', image: 'bellpepper.jpeg' },
];

const bestSellingItems = [
    { id: '4', name: 'Ginger', qty: '250gm', price: '$3.59', image: 'ginger.jpeg' },
    { id: '5', name: 'Eggplant', qty: '500gm', price: '$2.79', image: 'eggplant.jpeg' },
    { id: '6', name: 'Tomato', qty: '1kg', price: '$2.99', image: 'tomato.jpg' },
    { id: '7', name: 'Ginger', qty: '250gm', price: '$3.59', image: 'ginger.jpeg' },
    { id: '8', name: 'Eggplant', qty: '500gm', price: '$2.79', image: 'eggplant.jpeg' },
    { id: '9', name: 'Tomato', qty: '1kg', price: '$2.99', image: 'tomato.jpg' },
];

export default function Homepage() {
    const router = useRouter();

    const handleAddToCart = (name: string) => {
        Alert.alert('Added to cart', `${name} has been added to your cart.`);
    };

    const goToProductDetail = (item: any) => {
        router.push({
            pathname: "/Components/ProductDetail",
            params: {
                name: item.name,
                price: item.price,
                imageKey: item.image,
            },
        });
    };

    const renderProductCard = ({ item, isHorizontal = false }: any) => (
        <TouchableOpacity onPress={() => goToProductDetail(item)}>
            <View style={isHorizontal ? styles.horizontalCard : styles.card}>
                <Image source={imageMap[item.image]} style={styles.productImage} />
                <Text style={styles.productName}>{item.name}</Text>
                <Text style={styles.productQty}>{item.qty}</Text>
                <View style={styles.cardFooter}>
                    <Text style={styles.productPrice}>{item.price}</Text>
                    <TouchableOpacity style={styles.addButton} onPress={() => handleAddToCart(item.name)}>
                        <Feather name="plus" size={20} color="white" />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );

    const remainingItems = [...exclusiveItems.slice(2), ...bestSellingItems];

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.topBar}>
                <Feather name="map-pin" size={16} color="green" />
                <Text style={styles.locationText}>Dhaka, Banassre</Text>
                <Feather name="chevron-down" size={14} color="gray" />
            </View>

            <View style={styles.searchBar}>
                <Feather name="search" size={18} color="#999" />
                <TextInput
                    placeholder="Search Store"
                    placeholderTextColor="#999"
                    style={styles.searchInput}
                />
            </View>

            <ImageBackground
                source={imageMap['offerimage.jpg']}
                style={styles.banner}
                resizeMode="cover"
            >
                <View style={styles.bannerText}>
                    <Text style={styles.bannerHeading}>Fresh Vegetables</Text>
                    <Text style={styles.bannerSub}>Get Up To 40% OFF</Text>
                </View>
            </ImageBackground>

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Exclusive Offer</Text>
                <Text style={styles.seeAll}>See all</Text>
            </View>

            <FlatList
                horizontal
                data={exclusiveItems.slice(0, 2)}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => renderProductCard({ item, isHorizontal: true })}
                showsHorizontalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
                contentContainerStyle={styles.horizontalList}
            />

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>More Items</Text>
                <Text style={styles.seeAll}>See all</Text>
            </View>

            {remainingItems.map((item) => (
                <View key={item.id} style={{ marginBottom: 16 }}>
                    {renderProductCard({ item })}
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 16,
        backgroundColor: '#fff',
        paddingTop: 50,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    locationText: {
        fontSize: 16,
        fontWeight: '600',
        marginLeft: 8,
        marginRight: 4,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f2f3f2',
        paddingHorizontal: 12,
        height: 45,
        borderRadius: 12,
        marginBottom: 24,
    },
    searchInput: {
        flex: 1,
        marginLeft: 8,
        fontSize: 16,
    },
    banner: {
        height: 150,
        borderRadius: 12,
        overflow: 'hidden',
        justifyContent: 'flex-end',
        marginBottom: 24,
    },
    bannerText: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        padding: 16,
    },
    bannerHeading: {
        fontSize: 20,
        fontWeight: '600',
    },
    bannerSub: {
        fontSize: 14,
        color: 'green',
        marginTop: 4,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
    },
    seeAll: {
        fontSize: 14,
        color: 'green',
    },
    horizontalList: {
        paddingHorizontal: 4,
        paddingBottom: 20,
    },
    horizontalCard: {
        width: 160,
        backgroundColor: '#f9f9f9',
        borderRadius: 16,
        padding: 12,
    },
    card: {
        width: '100%',
        backgroundColor: '#f9f9f9',
        borderRadius: 16,
        padding: 12,
    },
    productImage: {
        width: '100%',
        height: 120,
        resizeMode: 'contain',
        marginBottom: 8,
    },
    productName: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
    },
    productQty: {
        fontSize: 12,
        color: '#777',
        marginBottom: 8,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    productPrice: {
        fontSize: 14,
        fontWeight: 'bold',
        color: 'green',
    },
    addButton: {
        backgroundColor: 'green',
        padding: 6,
        borderRadius: 16,
    },
});