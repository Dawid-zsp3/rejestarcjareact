import React, { useState } from "react";
import Wplogo from "./zdjecia/wplogo.png";

function WpList() {
    const [email, setEmail] = useState("");
    const [haslo, setHaslo] = useState("");
    const [powtorzHaslo, setPowtorzHaslo] = useState("");
    const [komunikat, setKomunikat] = useState("Autor: 12345678901");
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email.includes("@")) {
            setKomunikat("Nieprawidłowy adres e-mail");
            return;
        }
        if (haslo !== powtorzHaslo) {
            setKomunikat("Hasła się różnią");
            return;
        }
        setKomunikat(`Witaj ${email}`);
    };
    return (
        <div style={styles.container}>
            <img src={Wplogo} alt="wpLogo" style={styles.logo}/>
            <form onSubmit={handleSubmit} style={styles.form}>
                <input
                    type="text"
                    placeholder="Adres e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={styles.input}

                />
                <input
                    type="password"
                    placeholder="Hasło"
                    value={haslo}
                    onChange={(e) => setHaslo(e.target.value)}
                    style={styles.input}
                />
                <input
                    type="password"
                    placeholder="Powtórz hasło"
                    value={powtorzHaslo}
                    onChange={(e) => setPowtorzHaslo(e.target.value)}
                    style={styles.input}
                />
                <button type="submit" style={styles.button}>
                    Zaloguj się
                </button>
                <h6>Nie pamietasz hasla?</h6>
            </form>
            <p>{komunikat}</p>
        </div>
    );
}
const styles = {
    container: {
        width: "300px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",

    },
    form: {
        display: "flex",
        flexDirection: "column",
    },
    input: {
        margin: "5px 0",
        padding: "8px",
        fontSize: "14px",

    },
    button: {

        marginTop: "10px",
        padding: "10px",
        backgroundColor: "#0051ff",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",

    },

};
export default WpList;
