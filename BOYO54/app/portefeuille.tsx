import { View, Text, StyleSheet, Pressable } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";


export default function Portefeuille() {


  const [transactions, setTransactions] = useState<any[]>([]);



  useEffect(() => {

    chargerTransactions();

  }, []);



  const chargerTransactions = async () => {

    const data =
      await AsyncStorage.getItem("transactions");


    if (data) {

      setTransactions(JSON.parse(data));

    }

  };



  const revenus = transactions
    .filter((t)=>t.type==="revenu")
    .reduce((total,t)=> total + t.montant,0);



  const depenses = transactions
    .filter((t)=>t.type==="depense")
    .reduce((total,t)=> total + t.montant,0);



  const solde = revenus - depenses;



  return (

    <View style={styles.container}>


      <Text style={styles.title}>
        💰 MON PORTEFEUILLE BOYO
      </Text>



      <View style={styles.card}>


        <Text style={styles.balance}>
          Solde disponible :
        </Text>


        <Text style={styles.money}>
          {solde} €
        </Text>



        <Text style={styles.info}>
          📈 Revenus : {revenus} €
        </Text>


        <Text style={styles.info}>
          📉 Dépenses : {depenses} €
        </Text>



      </View>




      <Text style={styles.subtitle}>
        📜 HISTORIQUE
      </Text>



      {transactions.length > 0 ? (


        transactions.map((transaction,index)=>(


          <View
            key={index}
            style={styles.transaction}
          >

            <Text>
              {transaction.type==="revenu"
              ? "➕"
              : "➖"}
              {" "}
              {transaction.description}
            </Text>


            <Text>
              {transaction.montant} €
            </Text>


          </View>


        ))


      ) : (

        <Text>
          Aucun mouvement pour le moment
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
    padding:20,
    backgroundColor:"#fff",
  },


  title:{
    fontSize:26,
    fontWeight:"bold",
    textAlign:"center",
    marginTop:30,
    marginBottom:25,
  },


  card:{
    padding:20,
    borderWidth:1,
    borderColor:"#ddd",
    borderRadius:15,
    marginBottom:25,
  },


  balance:{
    fontSize:18,
  },


  money:{
    fontSize:32,
    fontWeight:"bold",
    marginVertical:10,
  },


  info:{
    fontSize:17,
    marginTop:10,
  },


  subtitle:{
    fontSize:22,
    fontWeight:"bold",
    marginBottom:15,
  },


  transaction:{
    flexDirection:"row",
    justifyContent:"space-between",
    padding:15,
    borderWidth:1,
    borderColor:"#ddd",
    borderRadius:10,
    marginBottom:10,
  },


  button:{
    backgroundColor:"#000",
    padding:15,
    borderRadius:10,
    marginTop:25,
  },


  buttonText:{
    color:"#fff",
    textAlign:"center",
    fontWeight:"bold",
  },


});