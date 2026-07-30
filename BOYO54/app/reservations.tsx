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

import {
router
} from "expo-router";


export default function Reservations(){


const [reservations,setReservations]=useState<any[]>([]);



useEffect(()=>{

charger();

},[]);




async function charger(){


const user = auth.currentUser;


if(!user){

Alert.alert(
"BOYO",
"Connexion nécessaire"
);

return;

}



const q=query(

collection(db,"reservations"),

where(
"voyageurId",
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



setReservations(liste);


}






function paiement(item:any){


router.push({

pathname:"/paiement",

params:{

reservationId:item.id,

montant:String(item.prixTotal),

depart:item.depart,

destination:item.destination

}

});


}





async function confirmerLivraison(item:any){


await updateDoc(

doc(
db,
"reservations",
item.id
),

{

statut:"Livrée"

}

);



Alert.alert(

"BOYO",

"Livraison confirmée"

);



charger();


}







function evaluation(item:any){


router.push({

pathname:"/evaluation",

params:{

reservationId:item.id

}

});


}






return(


<View style={styles.container}>


<Text style={styles.title}>
📦 MES RÉSERVATIONS BOYO
</Text>




<FlatList


data={reservations}


keyExtractor={(item)=>item.id}



renderItem={({item})=>(


<View style={styles.card}>


<Text style={styles.route}>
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





{
item.statut==="Acceptée"

&&

<Pressable

style={styles.button}

onPress={()=>paiement(item)}

>

<Text style={styles.text}>
💳 Payer maintenant
</Text>

</Pressable>

}





{
item.statut==="Payée"

&&

<Pressable

style={styles.button}

onPress={()=>confirmerLivraison(item)}

>

<Text style={styles.text}>
📦 Confirmer livraison
</Text>

</Pressable>

}





{
item.statut==="Livrée"

&&

<Pressable

style={styles.button}

onPress={()=>evaluation(item)}

>

<Text style={styles.text}>
⭐ Évaluer
</Text>

</Pressable>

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
fontSize:25,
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


button:{
backgroundColor:"#000",
padding:15,
borderRadius:10,
marginTop:15
},


text:{
color:"#fff",
textAlign:"center",
fontWeight:"bold"
}


});