import {
  collection,
  addDoc,
  getDocs,
  serverTimestamp
} from "firebase/firestore";

import {
  db
} from "./firebaseConfig";



export async function creerVoyage(data:any){


  const resultat = await addDoc(

    collection(db,"trajets"),

    {

      ...data,

      createdAt:serverTimestamp()

    }

  );


  return resultat.id;

}





export async function recupererVoyages(){


  const resultat = await getDocs(

    collection(db,"trajets")

  );


  const liste:any[]=[];



  resultat.forEach((item)=>{


    liste.push({

      id:item.id,

      ...item.data()

    });


  });



  return liste;


}