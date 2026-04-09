import { CameraType, CameraView, useCameraPermissions } from 'expo-camera'
import React, { useState } from 'react'
import { StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const scan = () => {
    const [facing, setFacing] = useState<CameraType>("back");
    const [permission, requestPermission] = useCameraPermissions();
    const [scanned, setScanned] = useState(false)
    const [data, setData] = useState('')

    if (!permission) {        // Camera permissions are still loading
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <Text >We need your permission to show the camera</Text>
                <TouchableOpacity style={{ backgroundColor: "#3e68e9", padding: 12, borderRadius: 6, marginTop: 15, }} onPress={requestPermission}>
                    <Text style={{ color: "#fff", textTransform: "uppercase" }} >grant permission</Text>
                </TouchableOpacity>

            </View>
        )
    }
    // function toggleCameraFacing() {
    //     setFacing(current => (current === "back" ? "front" : "back"))
    // }
    const handleBarCodeScanned = (data: any) => {
        setScanned(true)
        setData(data.data)

    }

    return (
        <SafeAreaView style={{ flex: 1, }}>
            <View style={StyleSheet.absoluteFillObject}>

                {
                    !scanned && (
                        <View style={styles.cameraview}>

                            <CameraView style={StyleSheet.absoluteFillObject} facing={facing} barcodeScannerSettings={{
                                barcodeTypes: ["qr"]
                            }}
                                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned} />
                        </View>
                    )
                }
                {
                    scanned === true && (
                        <View style={styles.result}>

                            <Text style={{ textAlign: "center" }}>{data}</Text>
                            <TouchableOpacity style={styles.scanagain} onPress={() => { setScanned(false) }} ><Text style={{ textAlign: "center", color: "#fff" }}>SCAN AGAIN</Text></TouchableOpacity>
                        </View>

                    )
                }
            </View>
            <StatusBar animated barStyle={"dark-content"} />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    cameraview: {
        flex: 1,
        // justifyContent: "center",
        // alignItems: "center",
        backgroundColor: '#000'

    },
    result: {

        flex: 1,
        // backgroundColor: "#e65656",
        justifyContent: "center",
        alignItems: "center",
        borderWidth: .5,
        borderColor: "#b7b7b7",
        marginVertical: 30,
        borderRadius: 7,
        padding: 10,

    }
    ,
    scanagain: {
        backgroundColor: "#4f4f4f",
        textAlign: "center",
        width: 250,
        padding: 12,
        marginTop: 30,
        borderRadius: 20,
        fontWeight: "bold"

    }
})
export default scan