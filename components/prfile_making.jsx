import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image,ActivityIndicator,Platform} from 'react-native';
import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {launchImageLibrary} from "react-native-image-picker"
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
export default function User({navigation}) {
  const [form, setform] = useState({name:"",bio:"",contact:"",intrst:"",image:""});
  const [anm,setanm]=useState(false)
  let showtst=(txt)=>{
    let tok=txt.includes("error")
    let typ;
       if(tok){
        typ="error"
       }
       else{
        typ="success"
       }
       Toast.show({type:typ,text1:txt})
  }
  let apicall=async()=>{
    try{
       for(let key in form){
        if(form[key]===""){
          showtst(`error! please fill the ${key}`)
          return;
        }
       }
       setanm(true)
    let formdata=new FormData();
    let token=await AsyncStorage.getItem("token");
    console.log("uri is "+form.image)
    console.log(form.name)
    formdata.append("form",JSON.stringify(form))
    formdata.append("token",token)
    formdata.append("image",{
      uri:form.image,
      type:"image/png",
      name:"profile.png"
    })
    let data=await fetch("http://10.0.2.2:3000/profile",{
      method:"POST",
      body:formdata
    })
    console.log(data)
    setanm(false)
    showtst("submitted succesfully");
    navigation.navigate("pet")
  }catch(err){
    setanm(false)
    showtst("error occured")
    console.log(err);
  }
  }
  let change=(key,text)=>{
    setform({
      ...form,
      [key]:text
    })

  }

  return (
    <LinearGradient colors={['#6a11cb', '#2575fc']} style={styles.gradient}>
      <View style={styles.container}>
       
        <TouchableOpacity
          style={styles.imageContainer}
          onPress={async() => {let res=await launchImageLibrary()
            console.log(res.assets[0].uri)
            change("image",res.assets[0].uri)
          }}>
          {form.image ? (
            <Image source={{uri:form.image}} style={styles.image} />
          ) : (
            <Text style={styles.imageText}>Tap to add image</Text>
          )}
        </TouchableOpacity>

     
        <TextInput
          placeholder="Enter your name"
          placeholderTextColor="#555"
          style={styles.input}
          value={form.name}
          onChangeText={(text)=>{change("name",text)}}
        />
        <TextInput
          placeholder="Enter your bio"
          placeholderTextColor="#555"
          style={styles.input}
          value={form.bio}
         onChangeText={(text)=>{change("bio",text)}}
        />
        <TextInput
          placeholder="Enter your contact"
          placeholderTextColor="#555"
          style={styles.input}
          value={form.contact}
        onChangeText={(text)=>{change("contact",text)}}
        />
        {anm?(
  <View style={styles.loaderOverlay}>
    <ActivityIndicator size="large" color="#fff" animating={anm}/>
    <Text style={styles.loaderText}>Uploading...</Text>
  </View>):null}
        <TextInput
          placeholder="Enter your interests"
          placeholderTextColor="#555"
          value={form.intrst}
          style={styles.input}
         onChangeText={(text)=>{change("intrst",text)}}
        />

       <Toast/>
        <TouchableOpacity style={styles.button} onPress={()=>{apicall()}}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  container: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    overflow:"hidden"
  },
  imageText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 14,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginVertical: 10,
    width: '100%',
    fontSize: 16,
    color: '#000',
  },
  button: {
    backgroundColor: '#ff6a00',
    paddingVertical: 15,
    borderRadius: 12,
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  loaderOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  
  loaderText: {
    marginTop: 10,
    color: "#fff",
    fontSize: 16,
  }
  
});
