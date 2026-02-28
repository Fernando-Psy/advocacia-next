"use client";

import { useState } from "react";

export default function Contato() {
    const [status, setStatus] = useState("");

    async function handleSubmit(e: any) {
        e.preventDefault();

        const formData = new FormData(e.target);

        const res = await fetch("/api/contact", {
            method: "POST",
            body: JSON.stringify({
                email: formData.get("email"),
            })
        });
        if (res.ok) setStatus("Mensagem enviada com sucesso!")
    }
    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4">
            <input type="email" name="email" placeholder="Email" />
            <button type="submit">Enviar</button>
            {status && <p>{status}</p>}
        </form>
    )
}