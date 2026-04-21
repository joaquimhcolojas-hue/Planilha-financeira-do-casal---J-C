
import React, { useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, onSnapshot } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_DOMINIO",
  projectId: "SEU_PROJECT_ID",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [desc, setDesc] = useState("");
  const [value, setValue] = useState("");
  const [user, setUser] = useState("Joaquim");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "expenses"), snap => {
      setExpenses(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  const add = async () => {
    if (!desc || !value) return;
    await addDoc(collection(db, "expenses"), {
      description: desc,
      amount: Number(value),
      user
    });
    setDesc("");
    setValue("");
  };

  const total = expenses.reduce((s,e)=>s+e.amount,0);

  return (
    <div style={{padding:20,fontFamily:"Arial"}}>
      <h2>Gastos Joaquim & Cláudia</h2>

      <p>Total gasto: R$ {total}</p>

      <input placeholder="descrição" value={desc} onChange={e=>setDesc(e.target.value)} />
      <input placeholder="valor" value={value} onChange={e=>setValue(e.target.value)} />

      <select value={user} onChange={e=>setUser(e.target.value)}>
        <option>Joaquim</option>
        <option>Cláudia</option>
      </select>

      <button onClick={add}>Adicionar</button>

      <ul>
        {expenses.map(e=>(
          <li key={e.id}>
            {e.user} - {e.description} - R$ {e.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}
