document.addEventListener("DOMContentLoaded", () => {
    const aboutButton = document.getElementById("aboutButton");
    const requestButtons = document.querySelectorAll(".request-button");
    const messageElement = document.getElementById("message");

    function showCompanyInfo() {
        alert("GlassNova cuenta con más de 20 años de experiencia en la industria del vidrio.");
    }

    function handleProductRequest(event) {
        const productCard = event.target.closest(".product-card");
        const productName = productCard.dataset.product;

        messageElement.textContent = `Solicitud enviada correctamente para: ${productName}`;
    }

    aboutButton.addEventListener("click", showCompanyInfo);

    requestButtons.forEach(button => {
        button.addEventListener("click", handleProductRequest);
    });
});