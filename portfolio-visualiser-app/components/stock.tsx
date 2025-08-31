import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import getBackgroundColor from "expo-blur/build/getBackgroundColor";

interface StockProps {
    logo: string | any; // Can be a URI string or require() for local images
    name: string;
    value: number;
    valueChange: number;
}

export const Stock: React.FC<StockProps> = ({ logo, name, value, valueChange }) => {
    const isPositiveChange = valueChange >= 0;
    const changeColor = isPositiveChange ? '#00C851' : '#FF4444'; // Green for positive, red for negative
    const changePrefix = isPositiveChange ? '+' : '-';

    return (
        <View style={styles.container}>
            <Image
                source={typeof logo === 'string' ? { uri: logo } : logo}
                style={styles.logo}
                resizeMode={"contain"}
            />
            <Text
                numberOfLines={1}
                ellipsizeMode="tail"
                style={styles.name}>{name}
            </Text>
            <View style={styles.priceSection}>
                <Text style={styles.value}>${value.toFixed(2)}</Text>
                <Text style={[styles.valueChange, { color: changeColor }]}>
                    {changePrefix}{valueChange.toFixed(2)}%
                </Text>
            </View>
            {/*<Image*/}
            {/*    source={typeof logo === 'string' ? { uri: logo } : logo}*/}
            {/*    style={styles.logo}*/}
            {/*    resizeMode="contain"*/}
            {/*/>*/}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 20,
        backgroundColor: '#fff',
        marginVertical: 4,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        }
    },
    logo: {
        width: '15%',
        height: '85%',
        alignItems: 'flex-start',
    },
    name: {
        width: '60%',
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
        paddingHorizontal: 16,
    },
    priceSection: {
        width: '25%',
        alignItems: 'flex-end',
    },
    value: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    valueChange: {
        fontSize: 14,
        fontWeight: '500',
        marginTop: 2,
    },
});

export default Stock;
