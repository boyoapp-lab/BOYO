import {
signOut
} from "firebase/auth";

import {
auth
} from "./firebaseConfig";


export async function deconnexion(){

await signOut(auth);

}