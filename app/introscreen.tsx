import { Inter_500Medium, Inter_900Black, useFonts } from '@expo-google-fonts/inter';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const introscreen = () => {

    const router = useRouter()
    let [fontsLoaded] = useFonts({
        Inter_900Black,
        Inter_500Medium
    });

    if (!fontsLoaded) {
        return null;
    }
    return (
        <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" }}>
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <View>
                    <Image source={require('../assets/images/grafic.jpg')} style={styles.image} />
                </View>
                <View>
                    <Text style={styles.title}>NewsPulse</Text>
                </View>

                <View>
                    <Text style={styles.subtitle}>Choose one of our subscriptions and stay informerd wherever you are</Text>
                </View>
                <View >

                    <TouchableOpacity style={styles.subscribeBtn} onPress={() => router.push('/(tabs)/home')}>
                        <Text style={{ color: "#fff", fontSize: 15, fontWeight: '500' }}>Subscribe</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    )
}


const styles = StyleSheet.create({
    image: {
        resizeMode: "cover",
        height: 300,
        width: 300
    },
    title: {

        textAlign: "center",
        fontFamily: 'Inter_500Medium',
        fontWeight: 'bold',
        fontSize: 40
    },
    subtitle: {
        width: 300,
        marginTop: 20,
        // borderWidth: 2,
        borderColor: "red",
        textAlign: "center",
        fontFamily: "Roboto-Regular",
        fontSize: 15,
        color: "#606060"
    }
    ,
    subscribeBtn: {

        marginTop: 40,
        backgroundColor: "#464646",
        paddingHorizontal: 80,
        paddingVertical: 10,
        color: "#fff",
        borderRadius: 8,
        textAlign: "justify",


    }
})

export default introscreen