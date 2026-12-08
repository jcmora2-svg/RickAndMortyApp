import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
} from '@ionic/angular';
import { CharacterService } from '../../services/character';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonAvatar,
    IonLabel,
  ],
})
export class HomePage implements OnInit {
  private characterService = inject(CharacterService);
  characters = signal<Character[]>([]);
  errorMsg = signal<string>('');
  failedImages = signal<Record<number, boolean>>({});
  private retryCounts: Record<number, number> = {};

  ngOnInit() {
    this.characterService.getCharacters().subscribe({
      next: (data) => {
        this.characters.set(Array.isArray(data) ? data : []);
      },
      error: (err) => {
        console.error('Error al cargar personajes:', err);
        this.errorMsg.set('No se pudieron cargar los personajes.');
      },
    });
  }

  onImgError(event: Event, char: Character) {
    const img = event.target as HTMLImageElement;
    const attempts = this.retryCounts[char.id] || 0;

    if (attempts < 3) {
      this.retryCounts[char.id] = attempts + 1;
      setTimeout(() => {
        img.src = `${char.image}?retry=${attempts + 1}`;
      }, 600 * (attempts + 1));
    } else {
      this.failedImages.update((current) => ({ ...current, [char.id]: true }));
    }
  }
}