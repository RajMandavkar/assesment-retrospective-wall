import { BoardCard } from './card.model';

export interface BoardSection {
    title: string;
    color: string;
    cards: BoardCard[];
}