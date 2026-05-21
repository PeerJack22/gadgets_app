import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton,
  IonFab, IonFabButton, AlertController
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GadgetsService, Gadget} from '../../services/gadgets'; 

@Component({
  selector: 'app-gadgets',
  templateUrl: './gadgets.page.html',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButton,
    IonFab, IonFabButton
  ],
  styleUrls: ['./gadgets.page.scss'],
})
export class GadgetPage implements OnInit {

  gadgets: Gadget[] = [];

  constructor(
    private gadgetsService: GadgetsService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.cargar();
  }

  ionViewWillEnter() {
    this.cargar();
  }

  async cargar() {
    this.gadgets = await this.gadgetsService.listar();
  }

  async eliminar(id: number) {
    const alert = await this.alertController.create({
      cssClass: 'neon-alert',
      header: 'Eliminar registro',
      message: '¿Seguro que deseas eliminar este gadget?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Continuar',
          handler: async () => {
            const alert2 = await this.alertController.create({
              cssClass: 'neon-alert neon-alert-danger',
              header: 'Confirmación final',
              message: 'Esta acción no se puede deshacer. ¿Eliminar definitivamente?',
              buttons: [
                { text: 'No', role: 'cancel' },
                {
                  text: 'Sí, eliminar',
                  role: 'destructive',
                  handler: async () => {
                    await this.gadgetsService.eliminar(id);
                    await this.cargar();
                  }
                }
              ]
            });

            await alert2.present();
          }
        }
      ]
    });

    await alert.present();
  }
}