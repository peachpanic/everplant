import { Scene } from 'phaser';

export class Preloader extends Scene {
    constructor() {
        super('Preloader');
    }

    init() {
        const { width, height } = this.scale;
        
        // Use the correct key and scale to fit
        const bg = this.add.image(width / 2, height / 2, 'summer-bg');
        bg.setDisplaySize(width, height);

        this.add.rectangle(width / 2, height / 2, 468, 32).setStrokeStyle(1, 0xffffff);

        const bar = this.add.rectangle(width / 2 - 230, height / 2, 4, 28, 0xffffff);

        this.load.on('progress', (progress: number) => {
            bar.width = 4 + (460 * progress);
        });
    }

    preload() {
        // Load other game assets here
        this.load.setPath('');
    }

    create() {
        this.scene.start('MainMenu');
    }
}