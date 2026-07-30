import React from "react";

import {
View,
Text,
Pressable,
Alert,
StyleSheet
} from "react-native";

import {
useLocalSearchParams,
router
} from "expo-router";

import {
doc,
updateDoc
} from "firebase/firestore";

import {
db
} from "../services/firebaseConfig";



export default function Paiement(){



const params =
useLocalSearchParams();



const reservationId =
String(params.reservationId || "");



const montant =
String(params.montant || "0");



const depart =
String(params.depart || "");



const destination =
String(params.destination || "");







async function validerPaiement(){


try{


if(!reservationId){


Alert.alert(

"BOYO",

"Aucune réservation trouvée"

);


return;

}





await updateDoc(

doc(
db,
"reservations",
reservationId
),

{

statut:"Payée"

}

);





Alert.alert(

"BOYO",

"Paiement validé avec succès"

);




router.replace("/reservations");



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
💳 PAIEMENT BOYO
</Text>




<View style={styles.card}>


<Text style={styles.info}>

✈️ {depart}
{" → "}
{destination}

</Text>




<Text style={styles.info}>

💰 Montant :
{" "}
{montant} €

</Text>



</View>






<Pressable

style={styles.button}

onPress={validerPaiement}

>


<Text style={styles.buttonText}>

✅ Valider le paiement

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



card:{

backgroundColor:"#FFFFFF",

borderWidth:1,

borderColor:"#CBD5E1",

borderRadius:12,

padding:20,

marginBottom:25

},



info:{

fontSize:18,

color:"#334155",

textAlign:"center",

marginBottom:12

},



button:{

backgroundColor:"#0EA5E9",

padding:18,

borderRadius:12

},



buttonText:{

color:"#FFFFFF",

fontWeight:"bold",

textAlign:"center",

fontSize:16

}


});