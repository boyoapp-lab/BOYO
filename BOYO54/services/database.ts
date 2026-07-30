import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  doc,
  updateDoc
} from "firebase/firestore";

import {
  db
} from "./firebaseConfig";



// ==========================
// UTILISATEURS
// ==========================

export async function addUser(data:any){

  return await addDoc(
    collection(db,"users"),
    data
  );

}



// ==========================
// VOYAGES
// ==========================

export async function addTrajet(data:any){

  return await addDoc(
    collection(db,"voyages"),
    data
  );

}



// ==========================
// EXPEDITIONS
// ==========================

export async function addExpedition(data:any){

  return await addDoc(
    collection(db,"expeditions"),
    data
  );

}



// ==========================
// RESERVATIONS
// ==========================

export async function addReservation(data:any){

  return await addDoc(
    collection(db,"reservations"),
    data
  );

}




// ==========================
// MESSAGES BOYO
// ==========================

export async function addMessage(data:any){

  return await addDoc(
    collection(db,"messages"),
    data
  );

}




export async function recupererMessages(){

  const q = query(

    collection(db,"messages"),

    orderBy(
      "dateCreation",
      "asc"
    )

  );


  const snapshot =
  await getDocs(q);



  return snapshot.docs.map(doc=>({

    id:doc.id,

    ...doc.data()

  }));

}



// ==========================
// MODIFICATION RESERVATION
// ==========================

export async function modifierReservation(

id:string,

data:any

){


await updateDoc(

doc(
db,
"reservations",
id
),

data

);


}