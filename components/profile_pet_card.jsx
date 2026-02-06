import { Button, StyleSheet, Text, View,Image,ActivityIndicator, TouchableOpacity} from 'react-native'
import React from 'react'
import { useState,useEffect} from 'react'
import AsyncStorage from "@react-native-async-storage/async-storage"
import RNFS from "react-native-fs"
export default function Data({navigation}) {
    const [data,setdata]=useState(null)
    const [pet_image,setptimg]=useState("")
    const [usr_image,setusrimg]=useState("")
    let [load,setload]=useState(false)
    useEffect(()=>{
    let apicall=async()=>{
        let usrid=await AsyncStorage.getItem("token")
        let data=await fetch(`http://10.0.2.2:3000/data?usr=${usrid}`)
        const dt=await data.json()
        console.log(dt)
        setdata(dt)
        if(dt.user==null){
          navigation.navigate("user")
          return;
        }
        setload(true)
        const ptimg = await RNFS.exists(dt.pet.src);
       let petimage=ptimg ? dt.pet.src : dt.pet.uri
        setptimg(petimage);
    
        const usrimg = await RNFS.exists(dt.user.src);
        let usrimage=usrimg ? dt.user.src : dt.user.uri
        setusrimg(usrimage);
    navigation.setOptions({
      headerLeft: () => (
        <TouchableOpacity onPress={()=>{navigation.navigate("user")}}>
        <Image
          source={{ uri:usrimage}}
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
         {!load?
          <ActivityIndicator size="large" animating={true}></ActivityIndicator>:(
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
              <Text style={styles.tag}>Gender: {data.pet.gender}</Text>
            </View>
    
            <View style={styles.row}>
              <Text style={styles.tag}>Weight: {data.pet.weight} kg</Text>
              <Text style={styles.tag}>
                Vaccinated: {data.pet.vacc ? "Yes" : "No"}
              </Text>
            </View>
          </View>
    
        </View>
        </>
        )}
        </View>
      )
    }

    const styles = StyleSheet.create({
        card: {
          width: "90%",
          backgroundColor: "#fff",
          borderRadius: 20,
          padding:20,
          elevation: 6,
        },
      
        section: {
          width: "100%",      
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
          alignSelf: "stretch", 
          marginVertical: 4,
        },
        tag: {
          backgroundColor: "#f1f1f1",
          paddingVertical: 6,
          paddingHorizontal: 10,
          borderRadius: 10,
          fontSize: 13,
          color: "#000",
          flex: 1,              
          textAlign: "center",  
          marginHorizontal: 4,  
        },
        
        
      });
      