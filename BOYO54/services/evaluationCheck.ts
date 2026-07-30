import {
collection,
getDocs,
query,
where,
limit
} from "firebase/firestore";

import {
db
} from "./firebaseConfig";



export async function verifierEvaluationObligatoire(
userId:string
){


try{


const reservationsQuery = query(

collection(db,"reservations"),

where(
"voyageurId",
"==",
userId
),

where(
"statut",
"==",
"Livrée"
),

limit(10)

);



const reservations =
await getDocs(reservationsQuery);




for(const reservation of reservations.docs){



const evaluationQuery = query(

collection(db,"evaluations"),

where(
"reservationId",
"==",
reservation.id
),

limit(1)

);



const evaluations =
await getDocs(evaluationQuery);





if(evaluations.empty){


return {

obligatoire:true,

reservationId:reservation.id

};


}


}





return {

obligatoire:false

};



}

catch(error){


console.log(
"Erreur vérification évaluation",
error
);


return {

obligatoire:false

};


}



}