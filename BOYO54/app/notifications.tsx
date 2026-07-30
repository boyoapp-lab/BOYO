import { View, Text, StyleSheet, Pressable } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";


export default function Notifications() {

  const [notifications, setNotifications] = useState<any[]>([]);


  useEffect(() => {

    chargerNotifications();

  }, []);



  const chargerNotifications = async () => {

    const data = await AsyncStorage.getItem("notifications");


    if (data) {

      setNotifications(JSON.parse(data));

    } else {

      const exemples = [

        {
          id:1,
          message:"✅ Votre réservation est confirmée",
          date:"Aujourd'hui"
        },

        {
          id:2,
          message:"💳 Paiement validé avec succès",
          date:"Aujourd'hui"
        },

        {
          id:3,
          message:"⭐ Vous avez reçu une nouvelle évaluation",
          date:"Hier"
        }

      ];


      await AsyncStorage.setItem(
        "notifications",
        JSON.stringify(exemples)
      );


      setNotifications(exemples);

    }

  };



  return (

    <View style={styles.container}>


      <Text style={styles.title}>
        🔔 NOTIFICATIONS BOYO
      </Text>



      {notifications.length > 0 ? (

        notifications.map((item)=>(

          <View
            key={item.id}
            style={styles.card}
          >

            <Text style={styles.message}>
              {item.message}
            </Text>


            <Text style={styles.date}>
              📅 {item.date}
            </Text>


          </View>

        ))

      ) : (

        <Text>
          Aucune notification
        </Text>

      )}




      <Pressable
        style={styles.button}
        onPress={()=>router.push("/")}
      >

        <Text style={styles.buttonText}>
          🏠 ACCUEIL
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
    backgroundColor:"#fff",
  },


  title:{
    fontSize:26,
    fontWeight:"bold",
    marginBottom:30,
  },


  card:{
    width:"90%",
    padding:15,
    borderWidth:1,
    borderColor:"#ddd",
    borderRadius:12,
    marginBottom:12,
  },


  message:{
    fontSize:17,
    fontWeight:"bold",
  },


  date:{
    marginTop:8,
    color:"#555",
  },


  button:{
    width:"90%",
    backgroundColor:"#000",
    padding:15,
    borderRadius:10,
    marginTop:20,
  },


  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold",
  },

});