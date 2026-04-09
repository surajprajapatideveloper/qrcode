import React from 'react'
import { Image, StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const home = () => {
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "flex-start", alignItems: "center", backgroundColor: "#fff", paddingTop: 40 }}>

      <View style={{ width: 350 }}>
        <View>
          <Text style={styles.title}>Total balance</Text>
          <Text style={styles.balance}>$231.68</Text>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
          <Text style={styles.transactions}>Transactions</Text>
          <Text style={styles.seeall}>See all</Text>
        </View>
        {/* =============================== */}
        <View style={styles.list}>
          <View style={{ flexDirection: "row", }}>
            <View>
              <Image style={styles.image} source={require("../../assets/images/icon.png")} />
            </View>
            <View style={{ paddingLeft: 10 }}>
              <Text>Instagram Reel</Text>
              <Text style={styles.username} >Mila Epson</Text>
            </View>
          </View>
          <View style={{ paddingLeft: 50 }}>
            <Text>10 Nov,12:00 pm</Text>
            <Text style={styles.userrevenue} >$210.00</Text>
          </View>
          <View>
          </View>
        </View>
        <View style={styles.list}>
          <View style={{ flexDirection: "row", }}>
            <View>
              <Image style={styles.image} source={require("../../assets/images/icon.png")} />
            </View>
            <View style={{ paddingLeft: 10 }}>
              <Text>Instagram Reel</Text>
              <Text style={styles.username} >Mila Epson</Text>
            </View>
          </View>
          <View style={{ paddingLeft: 50 }}>
            <Text>10 Nov,12:00 pm</Text>
            <Text style={styles.userrevenue} >$210.00</Text>
          </View>
          <View>
          </View>
        </View>

        <View style={styles.list}>
          <View style={{ flexDirection: "row", }}>
            <View>
              <Image style={styles.image} source={require("../../assets/images/icon.png")} />
            </View>
            <View style={{ paddingLeft: 10 }}>
              <Text>Instagram Reel</Text>
              <Text style={styles.username} >Mila Epson</Text>
            </View>
          </View>
          <View style={{ paddingLeft: 50 }}>
            <Text>10 Nov,12:00 pm</Text>
            <Text style={styles.userrevenue} >$210.00</Text>
          </View>
          <View>
          </View>
        </View>

        <View style={styles.list}>
          <View style={{ flexDirection: "row", }}>
            <View>
              <Image style={styles.image} source={require("../../assets/images/icon.png")} />
            </View>
            <View style={{ paddingLeft: 10 }}>
              <Text>Instagram Reel</Text>
              <Text style={styles.username} >Mila Epson</Text>
            </View>
          </View>
          <View style={{ paddingLeft: 50 }}>
            <Text>10 Nov,12:00 pm</Text>
            <Text style={styles.userrevenue} >$210.00</Text>
          </View>
          <View>
          </View>
        </View>

        {/* =============== */}

      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  title: {
    fontSize: 25,
    padding: 12,
    textAlign: "center",
    // borderColor: "red",
    // borderWidth: 2,
    color: "#414141"
  },
  balance: {
    fontSize: 40,
    fontWeight: "900",
    textAlign: "center",
    // borderColor: "red",
    // borderWidth: 2,
    lineHeight: 80
  },
  transactions: {
    fontSize: 20,
    fontWeight: "600"
  },
  seeall: {
    backgroundColor: "#505050",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 30,
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",

  },
  list: {
    flexDirection: "row", justifyContent: "space-between", borderWidth: 1, marginTop: 12, padding: 7, borderRadius: 6, borderColor: "#bbbbbb"
  },
  image: {
    resizeMode: "cover",
    height: 50,
    width: 50,
    borderRadius: 10
  }
  ,
  username: {
    fontWeight: "bold",
    fontSize: 15
  },
  userrevenue: {
    fontWeight: "bold",
    fontSize: 15
  }
})

export default home