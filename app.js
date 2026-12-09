let fotos = [];

document.addEventListener("DOMContentLoaded", () => {

    const now = new Date();

    document.getElementById("datum").value =
        now.toLocaleDateString("de-AT");

    document.getElementById("uhrzeit").value =
        now.toLocaleTimeString("de-AT");

    document
        .getElementById("fotoInput")
        .addEventListener("change", handlePhotos);

    document
        .getElementById("generateDocxButton")
        .addEventListener("click", generateDocx);

});

function handlePhotos(event) {

    const files = Array.from(event.target.files);

    files.forEach(file => {

        const reader = new FileReader();

        reader.onload = function(e) {

            fotos.push({
                dataUrl: e.target.result,
                name: file.name
            });

            renderGallery();
        };

        reader.readAsDataURL(file);
    });

    event.target.value = "";
}

function renderGallery() {

    const galerie =
        document.getElementById("fotoGalerie");

    galerie.innerHTML = "";

    fotos.forEach((foto, index) => {

        const container =
            document.createElement("div");

        container.style.display = "inline-block";
        container.style.margin = "10px";
        container.style.textAlign = "center";

        const image =
            document.createElement("img");

        image.src = foto.dataUrl;

        image.style.maxWidth = "140px";
        image.style.maxHeight = "140px";
        image.style.border = "1px solid #ccc";
        image.style.display = "block";
        image.style.marginBottom = "5px";

        const button =
            document.createElement("button");

        button.type = "button";
        button.textContent = "Löschen";

        button.onclick = () => {

            fotos.splice(index, 1);

            renderGallery();
        };

        container.appendChild(image);
        container.appendChild(button);

        galerie.appendChild(container);
    });
}

function dataURLtoUint8Array(dataURL) {

    const base64 =
        dataURL.split(",")[1];

    const binary =
        atob(base64);

    const bytes =
        new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i++) {

        bytes[i] =
            binary.charCodeAt(i);
    }

    return bytes;
}

function getImageSize(dataUrl) {

    return new Promise(resolve => {

        const img = new Image();

        img.onload = () => {

            const maxWidth = 500;

            const ratio =
                img.height / img.width;

            resolve({

                width: maxWidth,

                height: Math.round(
                    maxWidth * ratio
                )

            });
        };

        img.src = dataUrl;
    });
}

async function generateDocx() {

    const beschreibung =
        document
            .getElementById("beschreibung")
            .value
            .trim();

    if (!beschreibung) {

        alert(
            "Bitte Beschreibung eingeben."
        );

        return;
    }

    const datum =
        document.getElementById("datum")
            .value;

    const uhrzeit =
        document.getElementById("uhrzeit")
            .value;

    const personalnummer =
        document
            .getElementById("personalnummer")
            .value
            .trim() || "-";

    const {
        Document,
        Packer,
        Paragraph,
        HeadingLevel,
        TextRun,
        ImageRun
    } = docx;

    const children = [];

    children.push(

        new Paragraph({

            text: "Fotodokumentation",

            heading:
                HeadingLevel.TITLE

        })

    );

    children.push(
        new Paragraph(`Datum: ${datum}`)
    );

    children.push(
        new Paragraph(`Uhrzeit: ${uhrzeit}`)
    );

    children.push(
        new Paragraph(
            `Personalnummer: ${personalnummer}`
        )
    );

    children.push(
        new Paragraph("")
    );

    children.push(

        new Paragraph({

            text: "Beschreibung",

            heading:
                HeadingLevel.HEADING_1

        })

    );

    children.push(
        new Paragraph(beschreibung)
    );

    children.push(
        new Paragraph("")
    );

    children.push(

        new Paragraph({

            text: "Fotos",

            heading:
                HeadingLevel.HEADING_1

        })

    );

    for (let i = 0; i < fotos.length; i++) {

        const imageBytes =
            dataURLtoUint8Array(
                fotos[i].dataUrl
            );

        const size =
            await getImageSize(
                fotos[i].dataUrl
            );

        children.push(

            new Paragraph({

                children: [

                    new TextRun(
                        `Foto ${i + 1}`
                    )

                ]

            })

        );

        children.push(

            new Paragraph({

                children: [

                    new ImageRun({

                        data: imageBytes,

                        transformation: {

                            width:
                                size.width,

                            height:
                                size.height

                        }

                    })

                ]

            })

        );

        children.push(
            new Paragraph("")
        );
    }

    const doc = new Document({

        sections: [

            {

                properties: {},

                children: children

            }

        ]

    });

    const blob =
        await Packer.toBlob(doc);

    const now =
        new Date();

    const fileName =
        `Fotodokumentation_${
            now.getFullYear()
        }-${
            String(
                now.getMonth() + 1
            ).padStart(2, "0")
        }-${
            String(
                now.getDate()
            ).padStart(2, "0")
        }_${
            String(
                now.getHours()
            ).padStart(2, "0")
        }-${
            String(
                now.getMinutes()
            ).padStart(2, "0")
        }.docx`;

    saveAs(blob, fileName);
}

if ("serviceWorker" in navigator) {

    window.addEventListener(

        "load",

        () => {

            navigator
                .serviceWorker
                .register("./sw.js")
                .catch(console.error);

        }

    );
}