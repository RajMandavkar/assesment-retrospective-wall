import { Component, Input } from '@angular/core';
import { BoardSection } from '../../model/section.model';
import { CardComponent } from '../card/card';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { BoardCard } from '../../model/card.model';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-section',
  imports: [CardComponent, FormsModule, DragDropModule,MatIconModule],
  templateUrl: './section.html',
  styleUrl: './section.css',
})
export class Section {

  @Input() section!: BoardSection;
  isAdding = false;
  isModalOpen = false;
  newCardText = '';
  selectedCard: BoardCard | null = null;
  isEditMode = false;

  // MARK: - Open popup
  openModal() {
    this.isModalOpen = true;
  }

  // MARK: -  Close popup
  closeModal() {
    this.isModalOpen = false;
    this.newCardText = '';
  }

  // MARK: - Save card
  saveCard() {

    if (!this.newCardText.trim()) {
      return;
    }

    if (this.isEditMode && this.selectedCard) {

      this.selectedCard.text = this.newCardText;

    } else {

      this.section.cards.push({
        id: Date.now(),
        text: this.newCardText
      });

    }

    this.closeModal();

  }

  // MARK: - Drag and drop
  drop(event: CdkDragDrop<any[]>) {

    moveItemInArray(
      this.section.cards,
      event.previousIndex,
      event.currentIndex
    );

  }

  // MARK: - Edit mODAL

  openEditModal(card: BoardCard) {

    this.selectedCard = card;
    this.newCardText = card.text;
    this.isEditMode = true;
    this.isModalOpen = true;

  }
}