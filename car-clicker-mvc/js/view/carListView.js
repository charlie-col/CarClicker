export const carListView = {
    init(controller) {
        this.controller = controller;
        this.el = document.getElementById('car-list');
    },

    render(cars, currentCar) {
        this.el.innerHTML = '';

        cars.forEach(car => {
            const li = document.createElement('li');
            li.textContent = car.name;

            // 🔥 Clase para seleccionado
            if (car === currentCar) {
                li.classList.add('active');
            }

            li.addEventListener('click', () => {
                this.controller.selectCar(car);
            });

            this.el.appendChild(li);
        });
    }
};