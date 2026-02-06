import { StyleSheet, Text, View ,TouchableOpacity} from 'react-native'
import React from 'react'
import {useState,useEffect} from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
export default function Intro({navigation}) {
  useEffect(()=>{
     
     let timer=setTimeout(async()=>{
       let token=await AsyncStorage.getItem("token");
       if(!token){
        navigation.reset({
          index:0,
          routes:[{name:"login"}]
        })
       }
       else{
        navigation.reset({
          index:0,
          routes:[{name:"data"}]
        })
       }
      
     },5000)
     return () => clearTimeout(timer);
  },[])
  return (
    <View style={styles.container}>
      <Text style={styles.title}>PET</Text>
      <Text style={styles.tagline}>Because every pet deserves a profile</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2575fc",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#fff",
    letterSpacing: 3,
  },
  tagline: {
    marginTop: 10,
    fontSize: 14,
    color: "#e6e6e6",
    letterSpacing: 1,
  },
});
