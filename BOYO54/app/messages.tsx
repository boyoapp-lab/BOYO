import React, {useState} from "react";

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
auth
} from "../services/firebaseConfig";

import {
addMessage,
recupererMessages
} from "../services/database";



export default function Messages(){


const [message,setMessage]=useState("");

const [messages,setMessages]=useState<any[]>([]);




async function envoyer(){


try{


const user=auth.currentUser;


if(!user){

Alert.alert(
"BOYO",
"Connexion nécessaire"
);

return;

}



if(!message.trim()){

return;

}




await addMessage({

userId:user.uid,

message,

dateCreation:
new Date().toISOString()

});



setMessage("");



charger();


}

catch(error:any){


Alert.alert(
"Erreur",
error.message
);


}


}





async function charger(){


try{


const data =
await recupererMessages();


setMessages(data);


}

catch(error:any){

console.log(error);

}


}







return(


<View style={styles.container}>


<Text style={styles.title}>
💬 MESSAGES BOYO
</Text>





<FlatList

data={messages}

keyExtractor={(item)=>item.id}

renderItem={({item})=>(


<View style={styles.card}>


<Text style={styles.message}>

{item.message}

</Text>



</View>


)}


/>






<TextInput

style={styles.input}

placeholder="Écrire un message..."

placeholderTextColor="#64748B"

value={message}

onChangeText={setMessage}

/>





<Pressable

style={styles.button}

onPress={envoyer}

>


<Text style={styles.buttonText}>

📩 Envoyer

</Text>


</Pressable>





</View>


);


}







const styles=StyleSheet.create({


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

marginBottom:10

},



message:{

color:"#0F172A",

fontSize:16

},



input:{

backgroundColor:"#FFFFFF",

color:"#0F172A",

borderWidth:1,

borderColor:"#CBD5E1",

padding:14,

borderRadius:10,

marginTop:10,

fontSize:16

},



button:{

backgroundColor:"#0EA5E9",

padding:15,

borderRadius:12,

marginTop:10

},



buttonText:{

color:"#FFFFFF",

textAlign:"center",

fontWeight:"bold"

}


});