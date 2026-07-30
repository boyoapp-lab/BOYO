import React, {useEffect, useState} from "react";

import {
View,
Text,
Pressable,
FlatList,
StyleSheet,
Alert
} from "react-native";

import {
collection,
getDocs,
query,
where,
doc,
updateDoc
} from "firebase/firestore";

import {
db,
auth
} from "../services/firebaseConfig";



export default function DemandesRecues(){


const [demandes,setDemandes]=useState<any[]>([]);




useEffect(()=>{

chargerDemandes();

},[]);





async function chargerDemandes(){


const user = auth.currentUser;


if(!user){

return;

}



const q=query(

collection(db,"reservations"),

where(
"proprietaireVoyageId",
"==",
user.uid
)

);



const resultat = await getDocs(q);



const liste:any[]=[];



resultat.forEach((item)=>{


liste.push({

id:item.id,

...item.data()

});


});



setDemandes(liste);


}






async function modifierStatut(

id:string,

statut:string

){



await updateDoc(

doc(
db,
"reservations",
id
),

{

statut:statut

}

);



Alert.alert(

"BOYO",

"Demande mise à jour"

);



chargerDemandes();


}





return(


<View style={styles.container}>


<Text style={styles.title}>
📩 DEMANDES REÇUES
</Text>



<FlatList


data={demandes}


keyExtractor={(item)=>item.id}



renderItem={({item})=>(


<View style={styles.card}>


<Text style={styles.route}>
✈️ {item.depart} → {item.destination}
</Text>



<Text>
⚖️ {item.kilosDemandes} kg demandés
</Text>



<Text>
💰 {item.prixTotal} €
</Text>



<Text>
📌 Statut : {item.statut}
</Text>




{
item.statut==="En attente"

&&

<>


<Pressable

style={styles.accept}

onPress={()=>modifierStatut(
item.id,
"Acceptée"
)}

>

<Text style={styles.text}>
✅ Accepter
</Text>

</Pressable>





<Pressable

style={styles.refuse}

onPress={()=>modifierStatut(
item.id,
"Refusée"
)}

>

<Text style={styles.text}>
❌ Refuser
</Text>

</Pressable>


</>


}




</View>


)}



/>


</View>


);


}





const styles=StyleSheet.create({

container:{
flex:1,
padding:20,
backgroundColor:"#fff"
},


title:{
fontSize:26,
fontWeight:"bold",
marginTop:40,
marginBottom:20
},


card:{
backgroundColor:"#eee",
padding:15,
borderRadius:12,
marginBottom:15
},


route:{
fontSize:18,
fontWeight:"bold"
},


accept:{
backgroundColor:"green",
padding:14,
marginTop:12,
borderRadius:10
},


refuse:{
backgroundColor:"red",
padding:14,
marginTop:10,
borderRadius:10
},


text:{
color:"#fff",
textAlign:"center",
fontWeight:"bold"
}


});