import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image,ActivityIndicator } from 'react-native';
import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {launchImageLibrary} from "react-native-image-picker"
import AsyncStorage from '@react-native-async-storage/async-storage';
import Toast from 'react-native-toast-message';
import { Picker } from '@react-native-picker/picker';
export default function Pet({navigation}) {
  const [form, setform] = useState({petnm:"",breed:"",gen:"male",wt:0,vacc:false,age:0,image:""});
  const [anm,setanm]=useState(false)
  const[load,setload]=useState(false)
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
    setanm(true)
    let token=await AsyncStorage.getItem("token");
    formdata.append("form",JSON.stringify(form))
    formdata.append("token",token)
    formdata.append("image",{
      uri:form.image,
      type:"image/png",
      name:"pet.png"
    })
    let data=await fetch("http://10.0.2.2:3000/pet",{
      method:"POST",
      body:formdata
    })         
    console.log(data)
    showtst("submitted succesfully")
    setanm(false)
    navigation.reset({
      index:0,
      routes:[{name:"data"}]
    })
  }catch(err){
    setanm(false)
    showtst("error")
    console.log(err);
  }
  }
  let change=(key,text)=>{
      setform({...form,[key]:text})
  }

  return (
    <LinearGradient colors={['#6a11cb', '#2575fc']} style={styles.gradient}>
      <View style={styles.container}>
       <Text>PET</Text>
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

     <Toast/>
        <TextInput
          placeholder="Enter your Pet name"
          placeholderTextColor="#555"
          style={styles.input}  
          value={form.petnm}                              
          onChangeText={(text)=>{change("petnm",text)}}
        />
        <TextInput
          placeholder="Enter your Pet breed"
          placeholderTextColor="#555"
          style={styles.input}
          value={form.breed}
          onChangeText={(text)=>{change("breed",text)}}
        />
        <TextInput
          placeholder="Enter your Pet age"
          placeholderTextColor="#555"
          style={styles.input}
          value={form.age}
          onChangeText={(text)=>{change("age",Number(text))}}
        />
         {anm?(
  <View style={styles.loaderOverlay}>
    <ActivityIndicator size="large" color="#fff" />
    <Text style={styles.loaderText}>Uploading...</Text>
  </View>):null}
  <View style={styles.pickerWrapper}>
  <Picker
    selectedValue={form.gen}
    onValueChange={(text) => change("gen",text)}
    style={styles.picker}
    dropdownIconColor="#555"
  >
    <Picker.Item label="Select Gender" value="" />
    <Picker.Item label="Male" value="male" />
    <Picker.Item label="Female" value="female" />
  </Picker>
</View>
        <TextInput
          placeholder="Enter your Pet weight"
          placeholderTextColor="#555"
          style={styles.input}
          value={form.wt}
          onChangeText={(text)=>{change("wt",Number(text))}}
        />
         <TextInput
          placeholder="Enter your Pet vaccinated"
          placeholderTextColor="#555"
          style={styles.input}
          value={form.vacc}
          onChangeText={(text)=>{change("vacc",Boolean(text))}}
        />

       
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
  loaderOverlay:{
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
  },
  pickerLabel: {
    fontSize: 12,
    color: "#666",
    paddingHorizontal: 15,
    paddingTop: 8,
  },
  pickerWrapper: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginVertical: 10,
    width: "100%",
    overflow: "hidden",
  },
  
  picker: {
    height: 50,
    width: "100%",
    color: "#000",
  },
  
});
