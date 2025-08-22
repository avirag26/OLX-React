
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider ,signOut} from "firebase/auth"; 
import {getStorage} from 'firebase/storage'
import { collection, getDocs, getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyDBK177iZUnouqzhFt-uVZw95E8Hy0K_WY",
  authDomain: "olx-clone-c2bea.firebaseapp.com",
  projectId: "olx-clone-c2bea",
  storageBucket: "olx-clone-c2bea.firebasestorage.app",
  messagingSenderId: "49494181851",
  appId: "1:49494181851:web:0b96b1022c33b84b75c9fe"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const storage = getStorage(app);
const fireStore = getFirestore(app);






const fetchFromFirestore = async () => {
    try {
      const productsCollection = collection(fireStore, 'products');
      const productSnapshot = await getDocs(productsCollection);
      const productList = productSnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      })) 
      console.log("Fetched products from Firestore:", productList);
      return productList;
    } catch (error) {
      console.error("Error fetching products from Firestore:", error);
      return [];
    }
  };

  const logout = ()=>{
    signOut(auth)
}
  

  export {
    auth,
    provider,
    storage,
    fireStore,
    logout,
    fetchFromFirestore

  }