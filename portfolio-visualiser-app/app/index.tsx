import {Text, View, Image, StatusBar, TouchableOpacity, StyleSheet, Dimensions, ScrollView} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import {Stock} from "@/components/stock"
export default function Index() {
    const router = useRouter();

    const handlePlusPress = () => {
        console.log("Plus button pressed!");
        router.push('/add-stock');
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            {/* Custom Header */}
            <View style={styles.header}>
                <Image
                    source={require('./../assets/images/pieGraphLogo.png')}
                    style={styles.headerIcon}
                    resizeMode="contain"
                />
                <Text style={styles.headerTitle}>
                    Portfolio Visualiser
                </Text>
            </View>
                {/* Main Content */}
            <View style={styles.scrollView}>
                <ScrollView >
                    <Stock
                        logo={require('../assets/images/nvdaLogo.png')} // or "https://example.com/logo.png"
                        name="NVIDIA Corp."
                        value={150.25}
                        valueChange={2.50}
                    />
                    <Stock
                    logo={require('../assets/images/nvdaLogo.png')} // or "https://example.com/logo.png"
                    name="NVIDIA Corp."
                    value={150.25}
                    valueChange={2.50}
                    />
                    <Stock
                        logo={require('../assets/images/nvdaLogo.png')} // or "https://example.com/logo.png"
                        name="NVIDIA Corp."
                        value={150.25}
                        valueChange={2.50}
                    />
                    <Stock
                    logo={require('../assets/images/nvdaLogo.png')} // or "https://example.com/logo.png"
                    name="NVIDIA Corp."
                    value={150.25}
                    valueChange={2.50}
                    />
                    <Stock
                        logo={require('../assets/images/nvdaLogo.png')} // or "https://example.com/logo.png"
                        name="NVIDIA Corp."
                        value={150.25}
                        valueChange={2.50}
                    />
                    <Stock
                        logo={require('../assets/images/nvdaLogo.png')} // or "https://example.com/logo.png"
                        name="NVIDIA Corp."
                        value={150.25}
                        valueChange={2.50}
                    />
                    <Stock
                        logo={require('../assets/images/nvdaLogo.png')} // or "https://example.com/logo.png"
                        name="NVIDIA Corp."
                        value={150.25}
                        valueChange={2.50}
                    />
                    <Stock
                        logo={require('../assets/images/nvdaLogo.png')} // or "https://example.com/logo.png"
                        name="NVIDIA Corp."
                        value={150.25}
                        valueChange={2.50}
                    />
                </ScrollView>
            </View>
            <View style={styles.buttonContainer}>
                <TouchableOpacity
                    onPress={handlePlusPress}
                    style={styles.plusButton}
                >
                    <Text style={styles.plusText}>+</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    headerIcon: {
        width: 32,
        height: 32,
    },
    headerTitle: {
        marginLeft: 12,
        fontSize: 18,
        fontWeight: '600',
    },
    buttonContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    plusButton: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        padding: 15,
        backgroundColor: '#F8F8FF', // Off-white color
        borderWidth: 2,
        borderColor: '#003366', // Dark blue border
        borderRadius: 12, // Chamfered corners
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollView: {
        height: Dimensions.get('window').height - 270,
    },
    plusText: {
        color: '#003366',
        fontSize: 30,
        fontWeight: 'bold',
    },
});