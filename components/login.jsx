import { StyleSheet, Text, View,TextInput } from 'react-native'
import React from 'react'
import { Button ,TouchableOpacity} from 'react-native'
import {useState} from "react"
import Toast from "react-native-toast-message"
import AsyncStorage from "@react-native-async-storage/async-storage"
import Otp from "./otpopo"
export default function Login({navigation}) {
    let [gmail,setgmail]=useState("")
    let [pass,setpass]=useState("")
    let [sbt,setsbt]=useState(true)
    let apicall=async()=>{
      if(gmail==""){
           Toast.show({type:"error",text1:"please fill the email"})
           return
      }
      if(pass==""){
        Toast.show({type:"error",text:"plase fill the password"})
        return
      }
      try{
      let snd=await fetch("http://10.0.2.2:3000/otp",{
        method:"POST",
        headers:{
          "Content-type":"application/json"
        }
        ,
        body:JSON.stringify({gmail:gmail})

      })
      navigation.navigate("otp",{gmail:gmail,pass:pass,type:"login"})
    }catch(err){
      Toast.show({type:"error",text1:"error in generating otp"})
    }
    }
return (
      <View style={styles.container}>
        <Text style={styles.title}>Welcome Back 👋</Text>
        <Text style={styles.subtitle}>Login to continue</Text>
    
        <TextInput
          placeholder="Email"
          placeholderTextColor="#888"
          style={styles.input}
          onChangeText={text => setgmail(text)}
        />
    
        <TextInput
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
          style={styles.input}
          onChangeText={text => setpass(text)}
        />
    
        <TouchableOpacity style={styles.button} onPress={() => apicall()}>
          <Text style={styles.buttonText}>Verify Email</Text>
        </TouchableOpacity>
    
        <Toast />
    
        <View style={styles.footer}>
          <Text style={styles.footerText}>New to the app?</Text>
          <TouchableOpacity onPress={() => navigation.navigate("signup")}>
            <Text style={styles.link}> Sign up here</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
    
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 6,
    color: "#111",
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    color: "#666",
    marginBottom: 30,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 16,
    backgroundColor: "#fafafa",
    color: "#000",
  },
  button: {
    backgroundColor: "#2575fc",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    elevation: 2,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },
  footerText: {
    color: "#555",
    fontSize: 14,
  },
  link: {
    color: "#2575fc",
    fontSize: 14,
    fontWeight: "600",
  },
});
