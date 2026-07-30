import React, {useEffect, useState} from "react";

import {
View,
Text,
FlatList,
StyleSheet
} from "react-native";

import {
collection,
getDocs,
query,
where
} from "firebase/firestore";

import {
db,
auth
} from "../services/firebaseConfig";



export default function Demandes(){


const [demandes,setDemandes]=useState<any[]>([]);



useEffect(()=>{

chargerDemandes();

},[]);





async function chargerDemandes(){


const user = auth.currentUser;


if(!user){
return;
}



const q = query(

collection(db,"reservations"),

where(
"voyageurId",
"==",
user.uid
)

);



const resultat = await getDocs(q);


const liste:any[]=[];



resultat.forEach((doc)=>{

liste.push({

id:doc.id,

...doc.data()

});

});



setDemandes(liste);


}





return(

<View style={styles.container}>


<Text style={styles.title}>
🔔 MES DEMANDES BOYO
</Text>



<FlatList

data={demandes}

keyExtractor={(item)=>item.id}

renderItem={({item})=>(


<View style={styles.card}>


<Text>
✈️ {item.depart} → {item.destination}
</Text>


<Text>
⚖️ {item.kilosDemandes} kg
</Text>


<Text>
💰 {item.prixTotal} €
</Text>


<Text>
📌 Statut : {item.statut}
</Text>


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
fontSize:25,
fontWeight:"bold",
marginTop:40,
marginBottom:20
},

card:{
backgroundColor:"#eee",
padding:15,
marginBottom:15,
borderRadius:10
}

});