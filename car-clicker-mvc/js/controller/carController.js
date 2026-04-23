import { model } from '../model/carModel.js';
import { carListView } from '../view/carListView.js';
import { carView } from '../view/carView.js';

export const controller = {
    init() {
        model.currentCar = model.cars[0];

        carListView.init(this);
        carView.init(this);

        this.updateViews();
    },

    getCars() {
        return model.cars;
    },

    getCurrentCar() {
        return model.currentCar;
    },

    selectCar(car) {
        model.currentCar = car;
        this.updateViews();
    },

    incrementCounter() {
        const car = this.getCurrentCar();

        const confirmacion = confirm(`¿Realmente deseas elegir el carro "${car.name}"?`);

        if (confirmacion) {
            model.currentCar.clickCount++;
            this.updateViews();
        }
    },

    updateViews() {
        carListView.render(this.getCars(), this.getCurrentCar());
        carView.render(this.getCurrentCar());
    }
};