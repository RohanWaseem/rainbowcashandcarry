import React, { useState, useEffect } from 'react';
import axios from "axios";
import Cross from "../assets/cross.png";

const AccessControl = () => {
    const [signupdata, setSignupdata] = useState([]);
    const [edit, setEdit] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");
    const [id, setId] = useState("");

    // Fetch data from backend
    const fetchData = () => {
        axios.get("http://localhost:3000/getsignupdata")
            .then(res => setSignupdata(res.data.signupdata))
            .catch(err => console.error(err));
    };

    useEffect(() => {
        fetchData();
    }, []);

    // When clicking "Edit"
    const handle = (item) => {
        setEdit(true);
        setName(item.name);
        setEmail(item.email);
        setRole(item.role);
        setId(item._id); // store ID for update
    };

const handlesubmit = async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token"); // or however you store it

  try {
    const res = await fetch(`http://localhost:3000/signupdata/${id}`, {
      method: 'PUT',
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}` // send token here
      },
      body: JSON.stringify({ name, email, role })
    });

    const result = await res.json();

    if (!res.ok) {
      alert(result.message || "Update failed");
      return;
    }

    alert("Edited successfully");
    fetchData(); // refresh data
    setEdit(false);
  } catch (error) {
    console.error(error);
    alert("Something went wrong");
  }
};


    return (
        <div className="p-5 ">
            <div className="overflow-x-auto">
                <table className="table-auto border-collapse border border-gray-300 w-350 ml-10 mt-10">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="border border-gray-300 px-4 py-2 text-left">NAME</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Email</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Ownership</th>
                            <th className="border border-gray-300 px-4 py-2 text-left">Modify</th>
                        </tr>
                    </thead>
                    <tbody>
                        {signupdata.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center py-4">No data found</td>
                            </tr>
                        ) : (
                            signupdata.map((item, index) => (
                                <tr className="hover:bg-gray-100" key={index}>
                                    <td className="border border-gray-300 px-4 py-2">{item.name}</td>
                                    <td className="border border-gray-300 px-4 py-2">{item.email}</td>
                                    <td className="border border-gray-300 px-4 py-2">{item.role}</td>
                                    <td
                                        className="border border-gray-300 px-4 py-2 text-blue-500 cursor-pointer"
                                        onClick={() => handle(item)}
                                    >
                                        Edit
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {edit && (
                <div className='w-140 h-full pb-10 bg-gray-200 flex justify-center relative bottom-50 left-110'>
                    <form className='pt-10' onSubmit={handlesubmit}>
                        <img src={Cross} className='h-5 relative left-100 bottom-8 cursor-pointer' onClick={() => setEdit(false)} alt="Close" />
                        <label>Name</label><br />
                        <input type="text" className='border w-80 h-10 pl-2' value={name} onChange={(e) => setName(e.target.value)} /><br />
                        <label>Email</label><br />
                        <input type="email" className='border w-80 h-10 pl-2' value={email} onChange={(e) => setEmail(e.target.value)} /><br />
                        <label>Role</label><br />
                        <select className='w-80 h-10 border pl-2' value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="owner">Owner</option>
                            <option value="employee">Employee</option>
                            <option value="client">Client</option>
                        </select><br />
                        <button className='w-80 bg-gray-400 mt-5 p-3' type='submit'>SAVE</button>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AccessControl;
