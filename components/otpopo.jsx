import { StyleSheet, Text, View,TextInput,TouchableOpacity } from 'react-native'
import React from 'react'
import {useState,useEffect} from "react"
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { ActivityIndicator } from 'react-native/types_generated/index';
export default function Otp({route,navigation}){
    let {gmail,pass,type}=route.params;
    let [load,setload]=useState(false)
    const [otp,setotp]=useState("")
    let apicall=async()=>{
        try{
            let txt;
            if (!pass){
              Toast.show({ type: "error", text1: "Please enter password" }) 
              return
            }
            if (!gmail){
              Toast.show({ type: "error", text1: "Please enter email" }) 
              return 
            }
            else{
        let data=await fetch(`http://10.0.2.2:3000/auth/${type}`,{
            method:"POST",
            headers:{
                "Content-type":"application/json"
            },
            body:JSON.stringify({
                gmail:gmail,
                password:pass,
                otp:otp
            })
        })
        txt=await data.text();
    }
    let success = true;
    let toastType = "success";

    if (txt.toLowerCase().includes("error")) {
      success = false;
      toastType = "error";
    }

    Toast.show({
      type: toastType,
      text1: txt,
    });

    if (success) {
      let nextScreen;
      let txt_1=txt.split("!")[1]
      if (type === "signup") {
        nextScreen = "login";
      } 
      else if (type === "login") {
        await AsyncStorage.setItem("token", txt_1);
        nextScreen = "data"
      }

      navigation.reset({
        index: 0,
        routes: [{ name: nextScreen }],
      });
    }
    }catch(err){
        console.log(err);
    }
    }
    useEffect(()=>{
      Toast.show({type:"success",text1:"please enter otp"})
  },[])
    return (
        <View style={styles.container}>
          <View style={styles.box}>
            <Text style={styles.title}>OTP Verification</Text>
            <TextInput
              placeholder="Enter OTP"
              style={styles.input}
              onChangeText={setotp}
            />
       <Toast/>
            <TouchableOpacity
              style={styles.button}
              onPress={() => {apicall()}}
            >

              <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    const styles = StyleSheet.create({
        container: {
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.4)",
          justifyContent: "center",
          alignItems: "center",
        },
        box: {
          width: "85%",
          backgroundColor: "#fff",
          borderRadius: 15,
          padding: 20,
          alignItems: "center",
        },
        title: {
          fontSize: 20,
          fontWeight: "600",
          marginBottom: 15,
          color: "#000",
        },
        input: {
          width: "100%",
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 12,
          fontSize: 16,
          marginBottom: 20,
          textAlign: "center",
        },
        button: {
          backgroundColor: "#2575fc",
          paddingVertical: 12,
          paddingHorizontal: 40,
          borderRadius: 10,
        },
        buttonText: {
          color: "#fff",
          fontSize: 16,
          fontWeight: "600",
        },
      });
      