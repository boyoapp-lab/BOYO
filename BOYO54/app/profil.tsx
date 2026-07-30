import React, {useEffect, useState} from "react";

import {
View,
Text,
TextInput,
Pressable,
Alert,
StyleSheet
} from "react-native";

import {
auth
} from "../services/firebaseConfig";

import {
doc,
getDoc,
updateDoc
} from "firebase/firestore";

import {
db
} from "../services/firebaseConfig";



export default function Profil(){


const [nom,setNom] = useState("");

const [telephone,setTelephone] = useState("");

const [email,setEmail] = useState("");





useEffect(()=>{

chargerProfil();

},[]);





async function chargerProfil(){


try{


const user = auth.currentUser;


if(!user){

return;

}



const ref =
doc(db,"users",user.uid);



const snap =
await getDoc(ref);



if(snap.exists()){


const data=snap.data();


setNom(data.nom || "");

setTelephone(data.telephone || "");

setEmail(data.email || "");


}


}

catch(error:any){


Alert.alert(
"Erreur",
error.message
);


}


}







async function enregistrer(){


try{


const user=auth.currentUser;


if(!user){

return;

}



await updateDoc(

doc(db,"users",user.uid),

{

nom,

telephone

}

);




Alert.alert(

"BOYO",

"Profil mis à jour"

);


}

catch(error:any){


Alert.alert(
"Erreur",
error.message
);


}


}







return(


<View style={styles.container}>


<Text style={styles.title}>
👤 MON PROFIL
</Text>



<TextInput

style={styles.input}

placeholder="Nom"

placeholderTextColor="#64748B"

value={nom}

onChangeText={setNom}

/>




<TextInput

style={styles.input}

placeholder="Téléphone"

placeholderTextColor="#64748B"

value={telephone}

onChangeText={setTelephone}

/>




<TextInput

style={styles.input}

placeholder="Email"

placeholderTextColor="#64748B"

value={email}

editable={false}

/>




<Pressable

style={styles.button}

onPress={enregistrer}

>


<Text style={styles.buttonText}>

💾 Enregistrer

</Text>


</Pressable>





</View>


);


}






const styles=StyleSheet.create({


container:{

flex:1,

backgroundColor:"#F5FAFF",

padding:20,

justifyContent:"center"

},



title:{

fontSize:28,

fontWeight:"900",

color:"#0F172A",

textAlign:"center",

marginBottom:30

},



input:{

backgroundColor:"#FFFFFF",

color:"#0F172A",

borderWidth:1,

borderColor:"#CBD5E1",

borderRadius:10,

padding:14,

marginBottom:15,

fontSize:16

},



button:{

backgroundColor:"#0EA5E9",

padding:16,

borderRadius:12

},



buttonText:{

color:"#FFFFFF",

fontWeight:"bold",

textAlign:"center"

}


});