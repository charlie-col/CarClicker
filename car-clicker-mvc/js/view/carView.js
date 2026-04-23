export const carView = {
    init(controller) {
        this.controller = controller;

        this.nameEl = document.getElementById('car-name');
        this.imgEl = document.getElementById('car-img');
        this.countEl = document.getElementById('car-count');

        this.imgEl.addEventListener('click', () => {
            this.controller.incrementCounter();
        });
    },

    render(car) {
        this.nameEl.textContent = car.name;
        this.imgEl.src = car.imgSrc;
        this.countEl.textContent = car.clickCount;
    }
};