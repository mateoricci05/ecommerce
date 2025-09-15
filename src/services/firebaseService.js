/**
 * Servicio para interactuar con Firestore.
 * Debes copiar `.env.example` a `.env` y completar tus credenciales.
 * Si no quieres usar Firestore, el proyecto incluye `src/services/mockProducts.js` como alternativa.
 */
import { initializeApp } from 'firebase/app'
import { getFirestore, collection, getDocs, doc, getDoc, addDoc, Timestamp, query, where } from 'firebase/firestore'
import MOCK from './mockProducts'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}

let db = null
try{
  const app = initializeApp(firebaseConfig)
  db = getFirestore(app)
} catch(e){
  console.warn('Firebase no inicializado, usando mock:', e)
}

export async function getProducts(category = null){
  if(!db) {
    // usar mock local
    return MOCK.filter(p => category ? p.category === category : true)
  }
  const coll = collection(db, 'products')
  if(category){
    const q = query(coll, where('category', '==', category))
    const snap = await getDocs(q)
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  } else {
    const snap = await getDocs(coll)
    return snap.docs.map(d => ({ id: d.id, ...d.data() }))
  }
}

export async function getProduct(id){
  if(!db){
    return MOCK.find(p => p.id === id)
  }
  const d = await getDoc(doc(db, 'products', id))
  if(!d.exists()) return null
  return { id: d.id, ...d.data() }
}

export async function createOrder(order){
  if(!db){
    // mock: generar id aleatorio
    return 'MOCK-' + Math.random().toString(36).slice(2,9)
  }
  const ordersCol = collection(db, 'orders')
  const payload = { ...order, createdAt: Timestamp.fromDate(new Date()) }
  const ref = await addDoc(ordersCol, payload)
  return ref.id
}