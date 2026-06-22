import { Component, signal } from '@angular/core';
import { BoardSection } from './model/section.model';
import { Section } from './components/section/section';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [Section, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('assesment-retrospective-wall');
  isLoading = true; 
  selectedSection = 'All Sections';

  ngOnInit() {

    setTimeout(() => {
      this.isLoading = false;
    }, 1500);

  }

  // MARK: - Board sectionsSS
  sections: BoardSection[] = [
    {
      title: 'What went well',
      color: '#f7c995',
      cards: []
    },
    {
      title: 'What can be improved',
      color: '#d3f3f7',
      cards: []
    },
    {
      title: 'Start doing',
      color: '#d6eeaa',
      cards: []
    },
    {
      title: 'Action items',
      color: '#D3E8FF',
      cards: []
    }
  ];

  // MARK: - Filter options
  sectionOptions = [
    'All Sections',
    'What went well',
    'What can be improved',
    'Start doing',
    'Action items'
  ];

}