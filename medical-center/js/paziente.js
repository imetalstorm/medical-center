window.onload = async function () {

const params =
    new URLSearchParams(
        window.location.search
    );

const nome =
    params.get("nome");

if (!nome) {

    alert(
        "Paziente non specificato."
    );

    return;

}

const { data, error } =
    await supabaseClient
        .from(
            "cartelle_cliniche"
        )
        .select("*")
        .ilike(
            "nome_cognome",
            nome
        )
        .order(
            "data_ricovero",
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

document.getElementById(
    "nome_paziente"
).innerText =
    nome;

if (data.length > 0) {

    const ultimaCartella =
        data[0];

    document.getElementById(
        "totale_cartelle"
    ).innerHTML =

        "<strong>Data di nascita:</strong> " +
        (ultimaCartella.data_nascita || "N/D") +

        "<br><br>" +

        "<strong>Cartelle cliniche:</strong> " +
        data.length +

        "<br><br>" +

        "<strong>Ultimo reparto:</strong> " +
        (ultimaCartella.reparto || "N/D") +

        "<br><br>" +

        "<strong>Ultimo ricovero:</strong> " +
        (ultimaCartella.data_ricovero || "N/D");

}

const tbody =
    document.getElementById(
        "tabella_cartelle"
    );

tbody.innerHTML = "";

data.forEach(cartella => {

    tbody.innerHTML += `
    <tr>

        <td>${cartella.numero_protocollo || ""}</td>

        <td>${cartella.data_ricovero || ""}</td>

        <td>${cartella.reparto || ""}</td>

        <td>

            <button
            onclick="apriCartella('${cartella.id}')">
            📂 Apri
            </button>

        </td>

    </tr>
    `;

});


};

function apriCartella(id) {


window.location.href =
    "cartella.html?id=" + id;


}
