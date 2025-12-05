import { Scene } from 'phaser';

export class Boot extends Scene {
    constructor() {
        super('Boot');
    }

    preload() {
        this.load.image('summer-bg', 'summer.jpg');
    }

    create() {
        this.scene.start('Preloader');
    }
}