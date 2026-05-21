import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

export interface Gadget {
  id?: number;
  titulo: string;
  marca: string;
  precio: number;
  stock: number;
  categoria?: string;
  imagen_url?: string;
  video_url?: string;
}

@Injectable({
  providedIn: 'root'
})
export class GadgetsService {

  private supabase: SupabaseClient;

  constructor() {
    this.supabase = createClient(
      environment.supaBaseUrl,
      environment.supaAnonKey
    );
  }

  async listar() {
    const { data, error } = await this.supabase
      .from('gadgets')
      .select('*')
      .order('id', { ascending: false });

    if (error) throw error;
    return data as Gadget[];
  }

  async obtenerPorId(id: number) {
    const { data, error } = await this.supabase
      .from('gadgets')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data as Gadget;
  }

  async crear(gadget: Gadget) {
    const { data, error } = await this.supabase
      .from('gadgets')
      .insert(gadget)
      .select();

    if (error) throw error;
    return data;
  }

  async actualizar(id: number, gadget: Gadget) {
    const { data, error } = await this.supabase
      .from('gadgets')
      .update(gadget)
      .eq('id', id)
      .select();

    if (error) throw error;
    return data;
  }

  async eliminar(id: number) {
    const { error } = await this.supabase
      .from('gadgets')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
}