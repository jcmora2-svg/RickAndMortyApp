import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonSpinner,
} from '@ionic/angular';
import { CharacterService } from '../../services/character';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonSpinner,
  ],
})
export class DetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private characterService = inject(CharacterService);
  character = signal<Character | undefined>(undefined);
  loading = signal<boolean>(true);
  private retries = 0;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.characterService.getCharacterById(id).subscribe({
        next: (data) => {
          this.character.set(data);
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Error al cargar detalle:', err);
          this.loading.set(false);
        },
      });
    } else {
      this.loading.set(false);
    }
  }

  onImgError(event: Event, imageUrl: string) {
    const img = event.target as HTMLImageElement;
    if (this.retries < 3) {
      this.retries++;
      setTimeout(() => {
        img.src = `${imageUrl}?retry=${this.retries}`;
      }, 600 * this.retries);
    }
  }
}