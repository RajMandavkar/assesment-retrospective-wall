import { Component, EventEmitter, Input, Output } from '@angular/core';
import { BoardCard } from '../../model/card.model';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-card',
  imports: [FormsModule, MatIconModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class CardComponent {

  // MARK: - Input Properties
  @Input() card!: BoardCard;
  @Input() cardColor = '#ffffff';
  @Output() edit = new EventEmitter<BoardCard>();

  // MARK: - Enable Edit Mode
  editCard() {
    this.edit.emit(this.card);
  }

  // MARK: - Save Updated Card

  updateCard() {

    if (!this.card.text.trim()) {
      return;
    }

    this.card.isEditing = false;
  }

}