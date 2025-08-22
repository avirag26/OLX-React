import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { fireStore } from "./Firebase/Firebase";

const EditItem = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      const docRef = doc(fireStore, 'products', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setItem({ id, ...docSnap.data() });
      }
    };
    fetchItem();
  }, [id]);

  const handleChange = (e) => {
    setItem({ ...item, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const docRef = doc(fireStore, 'products', id);
    await updateDoc(docRef, {
      title: item.title,
      category: item.category,
      price: item.price,
      description: item.description,
    });
    navigate('/');
  };

  if (!item) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleUpdate} className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Edit Item</h2>
        <div className="mb-4">
          <label className="block mb-1 font-semibold">Title</label>
          <input name="title" value={item.title} onChange={handleChange} className="w-full p-2 border rounded" required />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-semibold">Category</label>
          <input name="category" value={item.category} onChange={handleChange} className="w-full p-2 border rounded" required />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-semibold">Price</label>
          <input name="price" value={item.price} onChange={handleChange} className="w-full p-2 border rounded" required type="number" />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-semibold">Description</label>
          <textarea name="description" value={item.description} onChange={handleChange} className="w-full p-2 border rounded" required />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">Update</button>
      </form>
    </div>
  );
};

export default EditItem;