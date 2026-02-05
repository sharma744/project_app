import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import {useState,useEffect} from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
export default function Intro({navigation}) {
  useEffect(()=>{
     
     setTimeout(async()=>{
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
  },[])
  return (
    <View>
      <Text>hello</Text>
    </View>
  )
}

const styles = StyleSheet.create({})