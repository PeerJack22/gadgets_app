import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonButton, IonIcon,
  IonFab, IonFabButton, AlertController
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { VideojuegosService, Videojuego } from '../../services/videojuegos';

@Component({
  selector: 'app-videojuegos',
  templateUrl: './videojuegos.page.html',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonLabel, IonButton,
    IonFab, IonFabButton
  ],
  styleUrls: ['./videojuegos.page.scss'],
})
export class VideojuegosPage implements OnInit {

  videojuegos: Videojuego[] = [];

  constructor(
    private videojuegosService: VideojuegosService,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.cargar();
  }

  ionViewWillEnter() {
    this.cargar();
  }

  async cargar() {
    this.videojuegos = await this.videojuegosService.listar();
  }

async eliminar(id: number) {
  const alert = await this.alertController.create({
    cssClass: 'neon-alert',
    header: 'Eliminar registro',
    message: '¿Seguro que deseas eliminar este videojuego?',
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
                  await this.videojuegosService.eliminar(id);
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