import { GameObjects, Scene } from 'phaser';

import { EventBus } from '../EventBus';


export class MainMenu extends Scene {
    private bg!: GameObjects.Image;
    title: GameObjects.Text;
    walletConnected: boolean = false;

    constructor() {
        super('MainMenu');
    }

    onWalletConnected() {
        this.walletConnected = true;
        this.title.setText('Ready to Play!');
    }


    create() {
        const { width, height } = this.scale;

        // Add background image centered and scaled to cover screen
        this.bg = this.add.image(width / 2, height / 2, 'summer-bg');
        this.bg.setDisplaySize(width, height);

        this.title = this.add.text(width / 2, 100, 'Connect Your Wallet', {
            fontSize: '48px',
            color: '#ffffff'
        }).setOrigin(0.5);

        EventBus.emit('show-wallet-ui', true);
        EventBus.emit('current-scene-ready', this);

        EventBus.on('wallet-connected', this.onWalletConnected, this);
    }

    changeScene() {
        if (!this.walletConnected) {
            console.warn('Wallet not connected!');
            return;
        }

        EventBus.emit('show-wallet-ui', false);
        this.scene.start('Game');
    }

    shutdown() {
        EventBus.off('wallet-connected', this.onWalletConnected, this);
    }

}
