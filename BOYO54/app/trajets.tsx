import React, {useEffect, useState} from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  Alert
} from "react-native";


import {
  recupererVoyages
} from "../services/voyages";


import {
  addReservation
} from "../services/database";


import {
  auth
} from "../services/firebaseConfig";




export default function Trajets(){


const [trajets,setTrajets]=useState<any[]>([]);

const [kilos,setKilos]=useState<any>({});




useEffect(()=>{

charger();

},[]);





async function charger(){

const data = await recupererVoyages();

setTrajets(data);

}







async function reserver(trajet:any){


try{


const user = auth.currentUser;



if(!user){

Alert.alert(
"BOYO",
"Connexion nécessaire"
);

return;

}




const quantite =
Number(kilos[trajet.id]);




if(!quantite){

Alert.alert(
"BOYO",
"Indiquez le nombre de kilos"
);

return;

}




if(quantite > trajet.kilosDisponibles){

Alert.alert(
"BOYO",
"Kilos insuffisants"
);

return;

}





const total =
quantite * trajet.prixKilo;





await addReservation({

voyageId:trajet.id,

voyageurId:user.uid,

depart:trajet.depart,

destination:trajet.destination,

kilosDemandes:quantite,

prixTotal:total,

statut:"En attente",

proprietaireVoyageId:trajet.userId

});





Alert.alert(
"BOYO",
"Réservation envoyée"
);



setKilos({

...kilos,

[trajet.id]:""

});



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
🔎 TRAJETS DISPONIBLES
</Text>





<FlatList

data={trajets}

keyExtractor={(item)=>item.id}


renderItem={({item})=>(


<View style={styles.card}>


<Text style={styles.route}>

✈️ {item.depart} → {item.destination}

</Text>



<Text style={styles.info}>
📅 {item.date}
</Text>



<Text style={styles.info}>
⚖️ {item.kilosDisponibles} kg disponibles
</Text>



<Text style={styles.info}>
💰 {item.prixKilo} €/kg
</Text>




<TextInput

style={styles.input}

placeholder="Nombre de kilos souhaités"

placeholderTextColor="#64748B"

keyboardType="numeric"

value={kilos[item.id] || ""}

onChangeText={(value)=>

setKilos({

...kilos,

[item.id]:value

})

}

/>





<Text style={styles.total}>

💵 Total :
{" "}
{Number(kilos[item.id] || 0) * item.prixKilo}
 €

</Text>






<Pressable

style={styles.button}

onPress={()=>reserver(item)}

>


<Text style={styles.buttonText}>

📦 Réserver ces kilos

</Text>


</Pressable>





</View>


)}


/>



</View>


);

}







const styles = StyleSheet.create({


container:{
flex:1,
backgroundColor:"#F5FAFF",
padding:20
},



title:{
fontSize:26,
fontWeight:"900",
color:"#0F172A",
textAlign:"center",
marginTop:40,
marginBottom:20
},



card:{

backgroundColor:"#FFFFFF",

borderWidth:1,

borderColor:"#CBD5E1",

padding:15,

borderRadius:12,

marginBottom:15

},



route:{

fontSize:18,

fontWeight:"bold",

color:"#0F172A"

},



info:{

fontSize:16,

color:"#334155",

marginTop:6

},



input:{

backgroundColor:"#FFFFFF",

color:"#0F172A",

borderWidth:1,

borderColor:"#CBD5E1",

padding:12,

borderRadius:10,

marginTop:12

},



total:{

fontSize:17,

fontWeight:"bold",

color:"#0F172A",

marginTop:10

},



button:{

backgroundColor:"#0EA5E9",

padding:15,

borderRadius:10,

marginTop:12

},



buttonText:{

color:"#FFFFFF",

textAlign:"center",

fontWeight:"bold"

}


});