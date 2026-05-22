import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButton,
  IonFab, IonFabButton, AlertController
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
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
  videoModalOpen = false;
  selectedVideoUrl: SafeResourceUrl | null = null;

  constructor(
    private gadgetsService: GadgetsService,
    private alertController: AlertController,
    private sanitizer: DomSanitizer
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

  getImageUrl(gadget: Gadget): string {
    if (gadget.imagen_path) {
      return this.gadgetsService.obtenerPublicUrl('gadgets-fotos', gadget.imagen_path);
    }

    return 'https://via.placeholder.com/600x400?text=Gadget';
  }

  getAudioUrl(gadget: Gadget): string {
    if (gadget.audio_path) {
      return this.gadgetsService.obtenerPublicUrl('gadgets-audios', gadget.audio_path);
    }

    return '';
  }

  abrirVideo(url?: string) {
    this.selectedVideoUrl = this.getYoutubeEmbedUrl(url);
    this.videoModalOpen = !!this.selectedVideoUrl;
  }

  cerrarVideo() {
    this.videoModalOpen = false;
    this.selectedVideoUrl = null;
  }

  getYoutubeEmbedUrl(url?: string): SafeResourceUrl | null {
    if (!url) return null;

    const videoIdMatch =
      url.match(/[?&]v=([^&]+)/) ||
      url.match(/youtu\.be\/([^?]+)/) ||
      url.match(/youtube\.com\/shorts\/([^?]+)/);

    const videoId = videoIdMatch?.[1];

    if (!videoId) return null;

    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${videoId}`
    );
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