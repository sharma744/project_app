import { Button, StyleSheet, Text, View,Image,ActivityIndicator, TouchableOpacity} from 'react-native'
import React from 'react'
import { useState,useEffect} from 'react'
import AsyncStorage from "@react-native-async-storage/async-storage"
import RNFS from "react-native-fs"
export default function Data({navigation}) {
    const [data,setdata]=useState(null)
    const [pet_image,setptimg]=useState("")
    const [usr_image,setusrimg]=useState("")
    useEffect(()=>{
    let apicall=async()=>{
        let usrid=await AsyncStorage.getItem("email")
        let data=await fetch(`http://10.0.2.2:3000/data?usr=${usrid}`)
        const dt=await data.json()
        console.log(dt)
        setdata(dt)
        let ptimg=await RNFS.exists(dt.pet.src)
        console.log(ptimg)
    if(ptimg){
        console.log("setting src")
        setptimg(dt.pet.src)
    }
    else{
        console.log("setting uri")
       setptimg(dt.pet.uri)
    }
    let usrimg=await RNFS.exists(dt.user.src)
    if(usrimg){
        setusrimg(dt.user.src)
    }
    else{
        setusrimg(dt.user.uri)
    }
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity onPress={()=>{navigation.navigate("user")}}>
        <Image
          source={{ uri: usr_image }}
          style={{ width: 40, height: 40, borderRadius: 20, marginLeft: 10 }}
        />
        </TouchableOpacity>
      ),
      headerTitle:dt.user.name,
    });
    }
    apicall();
},[])
  return (
    <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
         {data!=null?(
            <>
        <View style={styles.card}>
          {/* USER SECTION */}
          
          <View style={styles.section}>
            <Image
              source={{ uri:usr_image}}
              style={styles.userImage}
            />
            <Text style={styles.name}>{data.user.name}</Text>
            <Text style={styles.subText}>{data.user.bio}</Text>
            <Text style={styles.subText}>📞 {data.user.contact}</Text>
          </View>
    
          {/* DIVIDER */}
          <View style={styles.divider} />
    
          {/* PET SECTION */}
          <View style={styles.section}>
            <Image
              source={{ uri:pet_image}}
              style={styles.petImage}
            />
    
            <Text style={styles.petName}>
              {data.pet.petnm} • {data.pet.breed}
            </Text>
    
            <View style={styles.row}>
              <Text style={styles.tag}>Age: {data.pet.age}</Text>
              <Text style={styles.tag}>Gender: {data.pet.gen}</Text>
            </View>
    
            <View style={styles.row}>
              <Text style={styles.tag}>Weight: {data.pet.wt} kg</Text>
              <Text style={styles.tag}>
                Vaccinated: {data.pet.vacc ? "Yes" : "No"}
              </Text>
            </View>
          </View>
    
        </View>
        </>
        ):<ActivityIndicator size="large" animating={true} color="#fff"></ActivityIndicator>}
        </View>
      )
    }

    const styles = StyleSheet.create({
        card: {
          width: "90%",
          backgroundColor: "#fff",
          borderRadius: 20,
          padding:20,
          elevation: 6, // Android shadow
        },
      
        section: {
          alignItems: "center",
          marginBottom: 10,
        },
      
        userImage: {
          width: 100,
          height: 100,
          borderRadius: 50,
          marginBottom: 10,
        },
      
        petImage: {
          width: "100%",
          height: 160,
          borderRadius: 15,
          marginBottom: 10,
        },
      
        name: {
          fontSize: 20,
          fontWeight: "bold",
          color: "#222",
        },
      
        petName: {
          fontSize: 18,
          fontWeight: "600",
          marginBottom: 6,
        },
      
        subText: {
          fontSize: 14,
          color: "#666",
        },
      
        divider: {
          height: 1,
          backgroundColor: "#ddd",
          marginVertical: 15,
        },
      
        row: {
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
          marginVertical: 4,
        },
      
        tag: {
          backgroundColor: "#f1f1f1",
          paddingVertical: 4,
          paddingHorizontal: 10,
          borderRadius: 10,
          fontSize: 13,
        },
      });
      