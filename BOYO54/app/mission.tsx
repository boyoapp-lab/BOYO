import { View, Text, StyleSheet, Pressable } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";


export default function Mission() {


  const terminerMission = async () => {


    const transaction = {

      id: Date.now(),

      type:"revenu",

      description:
      "✈️ Transport de kilos BOYO terminé",

      montant:40,

      date:
      new Date().toLocaleDateString()

    };



    const data =
      await AsyncStorage.getItem("transactions");



    let transactions = [];



    if(data){

      transactions = JSON.parse(data);

    }



    transactions.push(transaction);



    await AsyncStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );



    const notification = {

      id:Date.now(),

      message:
      "💰 Votre revenu BOYO est disponible",

      date:"Aujourd'hui"

    };



    const anciennes =
      await AsyncStorage.getItem("notifications");



    let notifications=[];



    if(anciennes){

      notifications = JSON.parse(anciennes);

    }



    notifications.push(notification);



    await AsyncStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );



    router.push("/portefeuille");


  };




  return (

    <View style={styles.container}>


      <Text style={styles.title}>
        📦 MISSION BOYO
      </Text>


      <Text style={styles.text}>
        Votre transport est terminé ?
      </Text>



      <Pressable

        style={styles.button}

        onPress={terminerMission}

      >

        <Text style={styles.buttonText}>
          ✅ TERMINER LA MISSION
        </Text>


      </Pressable>


    </View>

  );

}



const styles = StyleSheet.create({

container:{
flex:1,
justifyContent:"center",
alignItems:"center",
padding:20,
backgroundColor:"#fff"
},


title:{
fontSize:28,
fontWeight:"bold",
marginBottom:25
},


text:{
fontSize:18,
marginBottom:30
},


button:{
backgroundColor:"#000",
padding:15,
borderRadius:10,
width:"90%"
},


buttonText:{
color:"#fff",
textAlign:"center",
fontWeight:"bold"
}

});