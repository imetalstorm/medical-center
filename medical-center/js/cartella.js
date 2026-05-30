window.onload = function () {

    const anno = new Date().getFullYear();

    const protocollo =
        "MC-" +
        anno +
        "-" +
        Math.floor(Math.random() * 9999)
            .toString()
            .padStart(4, "0");

    document.getElementById(
        "numero_protocollo"
    ).value = protocollo;

};

async function salvaCartella() {

    try {

        const dati = {

            numero_protocollo:
                document.getElementById(
                    "numero_protocollo"
                ).value,

            nome_cognome:
                document.getElementById(
                    "nome_cognome"
                ).value,

            data_nascita:
                document.getElementById(
                    "data_nascita"
                ).value || null,

            data_ricovero:
                document.getElementById(
                    "data_ricovero"
                ).value || null,

            reparto:
                document.getElementById(
                    "reparto"
                ).value,

            diagnosi:
                document.getElementById(
                    "diagnosi"
                ).value,

            trattamento:
                document.getElementById(
                    "trattamento"
                ).value,

            prognosi:
                document.getElementById(
                    "prognosi"
                ).value,

            nome_file_pdf: null,

            pdf_url: null

        };

        const { error } =
            await supabaseClient
                .from("cartelle_cliniche")
                .insert([dati]);

        if (error) {

            alert(
                error.message
            );

            return;
        }

        alert(
            "Cartella clinica salvata."
        );

        location.reload();

    }
    catch (errore) {

        console.error(
            errore
        );

        alert(
            errore.message
        );

    }

}