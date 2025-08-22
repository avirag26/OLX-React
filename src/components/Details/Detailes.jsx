import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { doc, deleteDoc } from "firebase/firestore";
import { fireStore } from "../Firebase/Firebase";

const Details = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const item = location.state?.item;

  if (!item) return <div className="text-center mt-10">No item found.</div>;

  const handleDelete = async () => {
    await deleteDoc(doc(fireStore, 'products', item.id));
    navigate('/');
  };

  const handleEdit = () => {
    navigate(`/edit/${item.id}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">{item.title}</h2>
        <img src={item.imageUrl || 'https://via.placeholder.com/150'} alt={item.title} className="mb-4 w-full h-48 object-contain rounded" />
        <p className="mb-2"><strong>Category:</strong> {item.category}</p>
        <p className="mb-2"><strong>Price:</strong> ₹{item.price}</p>
        <p className="mb-4"><strong>Description:</strong> {item.description}</p>
        <div className="flex gap-4">
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            onClick={handleEdit}
          >
            Edit
          </button>
          <button
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Details;