// LOAD JSON DATA
async function loadKatalog() {

    const container = document.getElementById("daftarSetup");

    // Stop if katalog container doesn't exist
    if (!container) {
        return;
    }

    try {

        const response = await fetch("../data/daftarSetup.json");
        const data = await response.json();

        container.innerHTML = "";

        data.forEach((setup) => {

            container.innerHTML += `
                <div class="bg-[#111827] rounded-2xl overflow-hidden border border-cyan-500/20 card-glow transition-custom">

                    <img
                        src="${setup.image}"
                        alt="${setup.nama}"
                        class="w-full h-56 object-cover"
                    >

                    <div class="p-6">

                        <h3 class="text-2xl font-bold mb-3 text-cyan-400">
                            ${setup.nama}
                        </h3>

                        <p class="text-gray-300 text-sm mb-4">
                            ${setup.deskripsi}
                        </p>

                        <div class="space-y-2 mb-5 text-sm text-gray-400">
                            <p>🎮 ${setup.console}</p>
                            <p>💻 ${setup.spec}</p>
                        </div>

                        <p class="text-xl font-bold mb-5 text-white">
                            ${setup.harga}
                        </p>

                        <a
                            href="booking.html"
                            class="block text-center bg-cyan-500 hover:bg-cyan-400 transition py-3 rounded-xl font-semibold"
                        >
                            Book Session
                        </a>

                    </div>
                </div>
            `;
        });

    } catch (error) {
        console.error("Error loading JSON:", error);
    }
}

// AUTO LOAD PAGE
window.addEventListener("DOMContentLoaded", loadKatalog);

// BOOKING FUNCTION
function kirimData() {

    const nama = document.getElementById("nama").value;
    const setup = document.getElementById("pilihanSetup").value;
    const tanggal = document.getElementById("tanggal").value;

    if (nama === "" || setup === "" || tanggal === "") {

        alert("Please complete all fields first!");
        return;
    }

    alert(
        "BOOKING CONFIRMATION" +
        "\n--------------------------" +
        "\nCustomer Name : " + nama +
        "\nSelected Setup : " + setup +
        "\nBooking Date : " + tanggal +
        "\n\nYour gaming session has been booked!"
    );

    clearForm();
}

// CLEAR FORM
function clearForm() {

    document.getElementById("nama").value = "";
    document.getElementById("pilihanSetup").selectedIndex = 0;
    document.getElementById("tanggal").value = "";
}