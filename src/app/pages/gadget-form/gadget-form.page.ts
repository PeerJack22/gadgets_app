import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonInput, IonButton,
  IonButtons, IonBackButton
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { GadgetsService, Gadget } from '../../services/gadgets';

@Component({
  selector: 'app-gadget-form',
  templateUrl: './gadget-form.page.html',
  styleUrls: ['./gadget-form.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonInput, IonButton,
    IonButtons, IonBackButton
  ]
})
export class GadgetFormPage implements OnInit {

  id?: number;

  gadget: Gadget = {
    titulo: '',
    marca: '',
    precio: 0,
    stock: 0,
    categoria: '',
    imagen_path: '',
    audio_path: '',
    video_url: ''
  };



  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private gadgetsService: GadgetsService,
    private sanitizer: DomSanitizer
  ) {}

  async ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.gadget = await this.gadgetsService.obtenerPorId(this.id);
    }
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

  getStoredImageUrl(path?: string): string {
    return path ? this.gadgetsService.obtenerPublicUrl('gadgets-fotos', path) : '';
  }

  getStoredAudioUrl(path?: string): string {
    return path ? this.gadgetsService.obtenerPublicUrl('gadgets-audios', path) : '';
  }

    imageFile?: File;
  audioFile?: File;
  imagePreviewUrl?: string;
  audioPreviewUrl?: string;
  
  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || !input.files.length) return;
  
    this.imageFile = input.files[0];
    this.imagePreviewUrl = URL.createObjectURL(this.imageFile);
  }
  
  onAudioSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || !input.files.length) return;
  
    this.audioFile = input.files[0];
    this.audioPreviewUrl = URL.createObjectURL(this.audioFile);
  }

async guardar() {
  try {
  const gadgetBase: Partial<Gadget> = {
    titulo: this.gadget.titulo,
    marca: this.gadget.marca,
    precio: this.gadget.precio,
    stock: this.gadget.stock,
    categoria: this.gadget.categoria,
    video_url: this.gadget.video_url
  };

  if (this.id) {
    await this.gadgetsService.actualizar(this.id, gadgetBase);

    const gadgetId = this.id;

    if (this.imageFile) {
      const imagenPath = `gadgets/${gadgetId}/foto.${this.imageFile.name.split('.').pop()}`;
      await this.gadgetsService.subirArchivo('gadgets-fotos', imagenPath, this.imageFile);
      await this.gadgetsService.actualizar(gadgetId, { imagen_path: imagenPath });
    }

    if (this.audioFile) {
      const audioPath = `gadgets/${gadgetId}/audio.${this.audioFile.name.split('.').pop()}`;
      await this.gadgetsService.subirArchivo('gadgets-audios', audioPath, this.audioFile);
      await this.gadgetsService.actualizar(gadgetId, { audio_path: audioPath });
    }
  } else {
    const creado = await this.gadgetsService.crear(gadgetBase);
    const gadgetId = creado?.[0]?.id;

    if (!gadgetId) return;

    const updateData: any = {};

    if (this.imageFile) {
      const imagenPath = `gadgets/${gadgetId}/foto.${this.imageFile.name.split('.').pop()}`;
      await this.gadgetsService.subirArchivo('gadgets-fotos', imagenPath, this.imageFile);
      updateData.imagen_path = imagenPath;
    }

    if (this.audioFile) {
      const audioPath = `gadgets/${gadgetId}/audio.${this.audioFile.name.split('.').pop()}`;
      await this.gadgetsService.subirArchivo('gadgets-audios', audioPath, this.audioFile);
      updateData.audio_path = audioPath;
    }

    if (Object.keys(updateData).length) {
      await this.gadgetsService.actualizar(gadgetId, updateData);
    }
  }

  this.router.navigate(['/gadgets']);
  } catch (error: any) {
    console.error('Error guardando gadget:', error);
    alert(`No se pudo guardar/actualizar. Detalle: ${error?.message || error}`);
  }
}

}