import React, { useState } from "react";
import googleLogo from "./zdjecia/google_logo.png";

function GmailLogin() {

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
            <img src={googleLogo} alt="Google Logo" style={styles.logo} />
            <h2>Zaloguj się</h2>
            <p style={{ color: "#5f6368" }}>Otwórz Gmaila</p>
            <form onSubmit={handleSubmit} style={styles.form}>
                <input
                    type="text"
                    placeholder="Adres e-mail lub telefon"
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
                <p style={styles.link}>Nie pamiętasz adresu?</p>
                <p style={styles.linkSmall}>

                    To nie Twój komputer? Aby zalogować się prywatnie, użyj trybu gościa.
                </p>
                <div style={styles.buttons}>
                    <p style={styles.link}>Utwórz konto</p>
                    <button type="submit" style={styles.button}>

                        Dalej
                    </button>
                </div>
            </form>
            <p>{komunikat}</p>
        </div>

    );
}
const styles = {

    container: {
        width: "350px",
        margin: "20px auto",
        padding: "30px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        textAlign: "left",
        fontFamily: "Arial, sans-serif",

    },

    logo: {

        width: "75px",
        display: "block",
        margin: "0 auto 10px auto",

    },

    form: {
        display: "flex",
        flexDirection: "column",
    },

    input: {
        margin: "8px 0",
        padding: "10px",
        fontSize: "14px",
        border: "1px solid #ccc",
        borderRadius: "4px",
    },
    button: {
        marginTop: "15px",
        padding: "10px 20px",
        backgroundColor: "#1a73e8",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        fontWeight: "bold",
        alignSelf: "flex-end",

    },

    link: {
        fontSize: "14px",
        color: "#1a73e8",
        cursor: "pointer",
        margin: "10px 0",

    },

    linkSmall: {
        fontSize: "12px",
        color: "#5f6368",
        marginBottom: "15px",
    },
    buttons: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",

    },

};

export default GmailLogin;
