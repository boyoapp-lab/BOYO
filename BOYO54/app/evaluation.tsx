import React, {useState} from "react";

import {
View,
Text,
TextInput,
Pressable,
StyleSheet,
Alert
} from "react-native";

import {
addDoc,
collection,
doc,
updateDoc
} from "firebase/firestore";

import {
db,
auth
} from "../services/firebaseConfig";

import {
router,
useLocalSearchParams
} from "expo-router";


export default function Evaluation(){


const params = useLocalSearchParams();


const reservationId =
String(params.reservationId || "");



const [note,setNote]=useState(0);

const [commentaire,setCommentaire]=useState("");





async function envoyerAvis(){



const user = auth.currentUser;



if(!user){

Alert.alert(
"BOYO",
"Connexion nécessaire"
);

return;

}





if(note===0 || commentaire.trim()===""){


Alert.alert(

"BOYO",

"Veuillez donner une note et un commentaire"

);


return;

}





try{



await addDoc(

collection(db,"evaluations"),

{

reservationId,

auteurId:user.uid,

note,

commentaire,

date:new Date().toISOString()

}

);





await updateDoc(

doc(

db,

"reservations",

reservationId

),

{

statut:"Terminée"

}

);





Alert.alert(

"BOYO",

"Merci pour votre évaluation ⭐"

);



router.replace("/");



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
⭐ ÉVALUATION BOYO
</Text>



<Text style={styles.label}>
Votre note obligatoire
</Text>




<View style={styles.stars}>


{[1,2,3,4,5].map((item)=>(


<Pressable

key={item}

onPress={()=>setNote(item)}

>

<Text style={styles.star}>

{item<=note ? "⭐":"☆"}

</Text>


</Pressable>


))}


</View>





<TextInput

style={styles.input}

placeholder="Votre commentaire obligatoire"

value={commentaire}

onChangeText={setCommentaire}

multiline

/>





<Pressable

style={styles.button}

onPress={envoyerAvis}

>


<Text style={styles.buttonText}>
✅ Envoyer mon avis
</Text>


</Pressable>




</View>


);


}




const styles=StyleSheet.create({

container:{
flex:1,
padding:20,
justifyContent:"center",
backgroundColor:"#fff"
},


title:{
fontSize:28,
fontWeight:"bold",
textAlign:"center",
marginBottom:30
},


label:{
textAlign:"center",
fontSize:18
},


stars:{
flexDirection:"row",
justifyContent:"center",
marginVertical:20
},


star:{
fontSize:40
},


input:{
height:120,
borderWidth:1,
borderColor:"#ccc",
borderRadius:10,
padding:15,
marginBottom:20
},


button:{
backgroundColor:"#000",
padding:16,
borderRadius:12
},


buttonText:{
color:"#fff",
textAlign:"center",
fontWeight:"bold"
}


});