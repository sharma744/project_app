import React from "react"
import {Text,View,Button,Image} from "react-native"
import Intro from "./intro"
import {NavigationContainer} from "@react-navigation/native"
import {createNativeStackNavigator} from "@react-navigation/native-stack"
import AsyncStorage from "@react-native-async-storage/async-storage"
import Login from "./login"
import Signup from "./signup"
import User from "./prfile_making"
import Pet from "./pet_profile"
import Data from "./profile_pet_card"
import Otp from "./otpopo"
export default function Nav(){
    let Stack=createNativeStackNavigator()
    return(
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown:false}}>
                <Stack.Screen name="Intro" component={Intro}></Stack.Screen>
                <Stack.Screen name="login" component={Login}></Stack.Screen>
                <Stack.Screen name="signup" component={Signup}></Stack.Screen>
                <Stack.Screen name="otp" component={Otp}></Stack.Screen>
                <Stack.Screen name="user" component={User}></Stack.Screen>
                <Stack.Screen name="pet" component={Pet}></Stack.Screen>
                <Stack.Screen name="data" component={Data} options={({navigation})=>({headerShown:true,headerRight:()=>(<Button title="logout" onPress={async()=>{await AsyncStorage.removeItem("token")
                    navigation.reset({index:0,routes:[{name:"login"}]})
                }}></Button>)})}></Stack.Screen>
            </Stack.Navigator>
        </NavigationContainer>
    );
}