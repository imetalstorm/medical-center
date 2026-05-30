let cartelle = [];

window.onload = async function () {

    await caricaCartelle();

};

async function caricaCartelle() {

    const { data, error } =
        await supabaseClient
            .from("cartelle_cliniche")
            .select("*")
            .order(
                "created_at",
                {
                    ascending: false
                }
            );

    if (error) {

        alert(
            error.message
        );

        return;
    }

    cartelle = data;

    mostraCartelle(
        cartelle
    );

}

function mostraCartelle(lista) {

    const tbody =
        document.getElementById(
            "tabella_cartelle"
        );

    tbody.innerHTML = "";

    lista.forEach(cartella => {

        tbody.innerHTML += `
        <tr>

            <td>${cartella.numero_protocollo || ""}</td>

            <td>${cartella.nome_cognome || ""}</td>

            <td>${cartella.reparto || ""}</td>

            <td>${cartella.data_ricovero || ""}</td>

            <td>

                <div class="actions">

                    <button
                    onclick="apriCartella('${cartella.id}')">
                    📂 Apri
                    </button>

                    <button
                    class="btn-delete"
                    onclick="eliminaCartella('${cartella.id}')">
                    🗑 Elimina
                    </button>

                </div>

            </td>

        </tr>
        `;

    });

}

function filtraCartelle() {

    const ricerca =
        document
            .getElementById(
                "ricerca"
            )
            .value
            .toLowerCase();

    const risultati =
        cartelle.filter(c =>

            (c.nome_cognome || "")
                .toLowerCase()
                .includes(
                    ricerca
                )

            ||

            (c.numero_protocollo || "")
                .toLowerCase()
                .includes(
                    ricerca
                )

        );

    mostraCartelle(
        risultati
    );

}

function apriCartella(id) {

    window.location.href =
        "cartella.html?id=" + id;

}

async function eliminaCartella(id) {

    const conferma =
        confirm(
            "Sei sicuro di voler eliminare questa cartella clinica?"
        );

    if (!conferma) {

        return;

    }

    const { error } =
        await supabaseClient
            .from(
                "cartelle_cliniche"
            )
            .delete()
            .eq(
                "id",
                id
            );

    if (error) {

        alert(
            error.message
        );

        return;
    }

    alert(
        "Cartella eliminata."
    );

    await caricaCartelle();

}