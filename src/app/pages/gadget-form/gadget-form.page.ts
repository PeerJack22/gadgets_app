import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonInput, IonButton,
  IonButtons, IonBackButton
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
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
    imagen_url: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private gadgetsService: GadgetsService
  ) {}

  async ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      this.id = Number(idParam);
      this.gadget = await this.gadgetsService.obtenerPorId(this.id);
    }
  }

  async guardar() {
    if (this.id) {
      await this.gadgetsService.actualizar(this.id, this.gadget);
    } else {
      await this.gadgetsService.crear(this.gadget);
    }

    this.router.navigate(['/gadgets']);
  }
}