import React from "react";

import {
View,
Text,
Pressable,
StyleSheet
} from "react-native";

import {
router
} from "expo-router";



export default function Menu(){


const items = [

["✈️","Je voyage","/voyage"],

["📦","J'expédie","/expedition"],

["🔎","Voir les trajets","/trajets"],

["📋","Mes réservations","/reservations"],

["💬","Messages","/messages"],

["💰","Portefeuille","/portefeuille"],

["🔔","Notifications","/notifications"],

["👤","Mon profil","/profil"],

["💳","Paiement","/paiement"]

];



return(

<View style={styles.container}>


<Text style={styles.title}>
☰ MENU BOYO
</Text>



{

items.map((item,index)=>(


<Pressable

key={index}

style={styles.item}

onPress={()=>router.push(item[2] as any)}

>


<Text style={styles.text}>

{item[0]} {item[1]}

</Text>


</Pressable>


))

}



<Pressable

style={styles.logout}

onPress={()=>router.replace("/connexion")}

>

<Text style={styles.logoutText}>

🚪 Déconnexion

</Text>

</Pressable>



</View>

);

}




const styles=StyleSheet.create({


container:{

flex:1,

backgroundColor:"#081120",

padding:25

},


title:{

fontSize:28,

fontWeight:"900",

color:"#D4AF37",

marginBottom:30

},


item:{

backgroundColor:"#0EA5E9",

padding:16,

borderRadius:12,

marginBottom:12

},


text:{

color:"#FFFFFF",

fontSize:16,

fontWeight:"bold"

},


logout:{

marginTop:20,

padding:16,

borderWidth:1,

borderColor:"#D4AF37",

borderRadius:12

},


logoutText:{

color:"#D4AF37",

textAlign:"center",

fontWeight:"bold"

}


});