let cartellaCorrente = null;

window.onload = async function () {

    const params = new URLSearchParams(
        window.location.search
    );

    const id = params.get("id");

    if (!id) {

        alert(
            "ID cartella mancante."
        );

        return;
    }

    const { data, error } =
        await supabaseClient
            .from("cartelle_cliniche")
            .select("*")
            .eq("id", id)
            .single();

    if (error) {

        alert(error.message);

        return;
    }

    cartellaCorrente = data;

    document.getElementById("protocollo").innerText =
        data.numero_protocollo || "";

    document.getElementById("nome").innerText =
        data.nome_cognome || "";

    document.getElementById("nascita").innerText =
        data.data_nascita || "";

    document.getElementById("ricovero").innerText =
        data.data_ricovero || "";

    document.getElementById("reparto").innerText =
        data.reparto || "";

    document.getElementById("diagnosi").innerText =
        data.diagnosi || "";

    document.getElementById("trattamento").innerText =
        data.trattamento || "";

    document.getElementById("prognosi").innerText =
        data.prognosi || "";

};

async function generaPdf() {

    if (!cartellaCorrente) {

        alert(
            "Cartella non caricata."
        );

        return;
    }

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF({

        orientation: "portrait",
        unit: "mm",
        format: "a4"

    });

    const img = new Image();

    img.src =
        "assets/template-cartella.png";

    img.onload = function () {

        pdf.addImage(
            img,
            "PNG",
            0,
            0,
            210,
            297
        );

        pdf.setTextColor(
            0,
            0,
            120
        );

        pdf.setFont(
            "helvetica",
            "normal"
        );

        pdf.setFontSize(11);

        pdf.text(
            String(cartellaCorrente.nome_cognome || ""),
            41,
            67
        );

        pdf.text(
            String(cartellaCorrente.data_nascita || ""),
            41,
            77.5
        );

        pdf.text(
            String(cartellaCorrente.numero_protocollo || ""),
            54,
            86
        );

        pdf.text(
            String(cartellaCorrente.data_ricovero || ""),
            41,
            97
        );

        pdf.text(
            String(cartellaCorrente.reparto || ""),
            46,
            107
        );

        pdf.setFontSize(9);

        const diagnosi =
            pdf.splitTextToSize(
                String(cartellaCorrente.diagnosi || ""),
                90
            );

        pdf.text(
            diagnosi,
            102,
            64
        );

        const trattamento =
            pdf.splitTextToSize(
                String(cartellaCorrente.trattamento || ""),
                180
            );

        pdf.text(
            trattamento,
            10,
            136
        );

        const prognosi =
            pdf.splitTextToSize(
                String(cartellaCorrente.prognosi || ""),
                180
            );

        pdf.text(
            prognosi,
            10,
            217
        );

        pdf.save(
            (
                cartellaCorrente.numero_protocollo ||
                "cartella"
            ) + ".pdf"
        );

    };

    img.onerror = function () {

        alert(
            "Impossibile caricare assets/template-cartella.png"
        );

    };

}