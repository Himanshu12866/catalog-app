// src/pages/Contact.jsx
import { useState } from "react";
import axios from "axios";
export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const sendData = await axios.post("https://formspree.io/f/mrbyljkk", form)

            if (sendData.status === 200) {
                alert(
                    "Thank you for contacting Me.Your Form Submitted Successfully"
                );
                setForm({
                    name: "",
                    email: "",
                    message: "",
                })
            } else {
                alert("Failed to submit the form. Please try again.");
                console.log("Form submission error:", sendData);
            }
        } catch (error) {
            alert("An error occurred while submitting the form.");
            console.error("Form submission error:", error);
        }
        console.log(form); // replace later with backend


    };

    return (
        <div className="p-6 max-w-xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Contact</h1>

            <form onSubmit={handleSubmit} className="space-y-4">

                <input
                    type="text"
                    placeholder="Name"
                    className="w-full border p-2 rounded"
                    onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                    }
                />

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full border p-2 rounded"
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                />

                <textarea
                    placeholder="Message"
                    className="w-full border p-2 rounded"
                    rows="4"
                    onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                    }
                />

                <button className="bg-black text-white px-4 py-2 rounded cursor-pointer">
                    Submit
                </button>
            </form>
        </div>
    );
}