document.addEventListener("DOMContentLoaded", () => {

    function updateClock() {
        const clock = document.getElementById("clock");

        clock.textContent = new Date().toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    }

    updateClock();
    setInterval(updateClock, 1000);

    document.getElementById("year").textContent =
        new Date().getFullYear();

});