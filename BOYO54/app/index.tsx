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


export default function Index(){


return(

<View style={styles.container}>


<Text style={styles.logo}>

🚀 BOYO

</Text>



<Text style={styles.title}>

VOYAGE UTILE.

</Text>


<Text style={styles.title}>

SOLIDARITÉ RÉELLE.

</Text>



<Text style={styles.subtitle}>

Voyagez. Gagnez. Expédiez en toute confiance.

</Text>





<Pressable

style={styles.button}

onPress={()=>router.push("/connexion")}

>

<Text style={styles.buttonText}>

🔐 SE CONNECTER

</Text>

</Pressable>





<Pressable

style={styles.button}

onPress={()=>router.push("/creer-compte")}

>

<Text style={styles.buttonText}>

📝 CRÉER UN COMPTE

</Text>

</Pressable>





<Text style={styles.stats}>

+10 000 utilisateurs

{"\n"}

98 % satisfaction

{"\n"}

France • Congo • Sénégal • Mali • Côte d'Ivoire

</Text>





<Text style={styles.footer}>

BOYO © 2026

</Text>



</View>

);

}





const styles = StyleSheet.create({


container:{

flex:1,

backgroundColor:"#081120",

padding:20,

alignItems:"center",

justifyContent:"center"

},



logo:{

fontSize:48,

fontWeight:"900",

color:"#D4AF37",

marginBottom:35

},



title:{

fontSize:28,

fontWeight:"900",

color:"#D4AF37",

textAlign:"center"

},



subtitle:{

color:"#FFFFFF",

fontSize:16,

textAlign:"center",

marginVertical:20

},



button:{

backgroundColor:"#0EA5E9",

width:"100%",

padding:16,

borderRadius:15,

marginTop:12

},



buttonText:{

color:"#FFFFFF",

fontSize:16,

fontWeight:"bold",

textAlign:"center"

},



stats:{

color:"#CBD5E1",

fontSize:14,

textAlign:"center",

marginTop:30

},



footer:{

color:"#FFFFFF",

marginTop:25

}


});