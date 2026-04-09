import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from "expo-router";

export default function TabLayout() {
    return (

        <Tabs screenOptions={{
            tabBarActiveTintColor: "#525252", headerShown: false, tabBarStyle: {
                backgroundColor: "#fff",
                borderColor: "#fff",
                elevation: 0.0
            }
        }}>
            <Tabs.Screen
                name="home"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
                }}
            />
            <Tabs.Screen
                name="scan"
                options={{
                    title: "Scan",
                    tabBarIcon: ({ color }) => <FontAwesome size={28} name="qrcode" color={color} />,
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title: "settings",
                    tabBarIcon: ({ color }) => <FontAwesome size={28} name="gears" color={color} />,
                }}
            />

        </Tabs >


    );
}