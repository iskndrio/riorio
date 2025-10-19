const ekstra = [
    {name: "basket", img: "../ekstra/basket.png"}
];

const container = document.getElementById("ekstra-container");

ekstra.forEach((item) => {
    const marginClass = item.marginY === false ? "" : "";

    const cardHTML = `
    <div class="col-lg-12">
                <div class="row">
                    <div class="col-md-3">
                        <div class="card-shadow">
                            <div class="card-header">
                                <img src="${item.img}" alt="">
                                <div class="card-body">
                                    <h3>${item.name}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    `;

    container.insertAdjacentHTML("beforeend", cardHTML)
});
