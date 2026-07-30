import React, { useState } from "react";

import {
View,
Text,
TextInput,
Pressable,
Alert,
StyleSheet
} from "react-native";

import {
useLocalSearchParams,
router
} from "expo-router";

import {
addReservation
} from "../services/database";

import {
auth
} from "../services/firebaseConfig";



export default function Reservation(){


const params = useLocalSearchParams();



const [kilos,setKilos] = useState("");



const prixKg =
Number(params.prix || 0);



const total =
Number(kilos || 0) * prixKg;





async function confirmerReservation(){


try{


const user = auth.currentUser;



if(!user){


Alert.alert(
"BOYO",
"Vous devez être connecté"
);


return;

}





await addReservation({

trajetId:params.trajetId,

voyageurId:user.uid,

depart:params.depart,

destination:params.destination,

kilosDemandes:Number(kilos),

prixTotal:total,

statut:"En attente",

dateCreation:
new Date().toISOString()

});





Alert.alert(

"BOYO",

"Votre réservation est envoyée !"

);



router.back();



}


catch(error:any){


Alert.alert(

"Erreur",

error.message

);


}


}





return (


<View style={styles.container}>


<Text style={styles.title}>
📦 Réserver des kilos
</Text>




<View style={styles.card}>


<Text style={styles.route}>

✈️ {params.depart}
{" → "}
{params.destination}

</Text>




<Text style={styles.info}>

💰 Prix :
{" "}
{prixKg} €/kg

</Text>



</View>





<TextInput

style={styles.input}

placeholder="Nombre de kilos"

placeholderTextColor="#64748B"

value={kilos}

onChangeText={setKilos}

keyboardType="numeric"

/>





<Text style={styles.total}>

Total :
{" "}
{total} €

</Text>





<Pressable

style={styles.button}

onPress={confirmerReservation}

>


<Text style={styles.buttonText}>

✅ Confirmer la réservation

</Text>


</Pressable>





</View>


);

}





const styles = StyleSheet.create({


container:{

flex:1,

backgroundColor:"#F5FAFF",

padding:20,

justifyContent:"center"

},



title:{

fontSize:27,

fontWeight:"900",

color:"#0F172A",

textAlign:"center",

marginBottom:30

},



card:{

backgroundColor:"#FFFFFF",

borderWidth:1,

borderColor:"#CBD5E1",

padding:18,

borderRadius:12,

marginBottom:20

},



route:{

fontSize:18,

fontWeight:"bold",

color:"#0F172A"

},



info:{

fontSize:16,

color:"#334155",

marginTop:10

},



input:{

backgroundColor:"#FFFFFF",

color:"#0F172A",

borderWidth:1,

borderColor:"#CBD5E1",

padding:14,

borderRadius:10,

fontSize:16

},



total:{

fontSize:22,

fontWeight:"bold",

color:"#0F172A",

marginVertical:20

},



button:{

backgroundColor:"#0EA5E9",

padding:16,

borderRadius:12

},



buttonText:{

color:"#FFFFFF",

fontWeight:"bold",

textAlign:"center",

fontSize:16

}


});