
import { Redirect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
const index = () => {


  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" }}>
      {/* <Introscreen/> */}
      <Redirect href="/introscreen"/>
    </SafeAreaView>
  )
}


export default index