import { StyleSheet, Text, View,TextInput,TouchableOpacity } from 'react-native'
import React from 'react'
import {useState,useEffect} from "react"
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
export default function Otp({route,navigation}){
    let {gmail,pass,type}=route.params;
    useEffect(()=>{
        Toast.show({type:"success",text1:"otp send succesfully"})
    })
    const [otp,setotp]=useState(0)
    let apicall=async()=>{
        try{
            let txt;
            if (!pass) return Toast.show({ type: "error", text1: "Please enter password" });
            if (!gmail) return Toast.show({ type: "error", text1: "Please enter email" });
            else{
        let data=await fetch(`http://10.0.2.2:3000/${type}`,{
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
   let typ;
   let flag=0;
      if(txt.match("error")){
         typ="error"
         flag=1;
      }
      else{
        typ="error"
      }

        Toast.show({type:typ,
            text1:txt
        })
        if(flag==0){
            let nm;
            if(type=="signup"){
               nm="login"
            }
            else if(type=="login"){
              await AsyncStorage.setItem("token",txt)
                nm="user"
            }
            navigation.reset({
                index:0,
                routes:[{name:nm}]
              })
        }
    }catch(err){
        console.log(err);
    }
    }
    return (
        <View style={styles.container}>
          <View style={styles.box}>
            <Text style={styles.title}>OTP Verification</Text>
            <TextInput
              placeholder="Enter OTP"
              style={styles.input}
              value={otp}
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
      