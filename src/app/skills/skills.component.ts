import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface SkillGroup {
  title: string;
  icon: string;
  skills: string[];
  note?: string;
}

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
  skillGroups: SkillGroup[] = [
    {
      title: 'Languages',
      icon: 'fa-solid fa-code',
      skills: [
        'Java',
        'SQL',
        'JavaScript',
        'TypeScript'
      ]
    },
    {
      title: 'Backend',
      icon: 'fa-solid fa-server',
      skills: [
        'Spring Boot',
        'Spring Data JPA',
        'Hibernate'
      ]
    },
    {
      title: 'Frontend',
      icon: 'fa-solid fa-laptop-code',
      skills: [
        'Angular',
        'HTML',
        'CSS'
      ]
    },
    {
      title: 'Testing',
      icon: 'fa-solid fa-vial-circle-check',
      skills: [
        'JUnit',
        'Mockito',
        'Jasmine',
        'Cypress'
      ]
    },
    {
      title: 'DevOps & Tools',
      icon: 'fa-solid fa-screwdriver-wrench',
      skills: [
        'Git',
        'Jenkins',
        'CI/CD',
        'SonarQube',
        'Insomnia'
      ]
    },
    {
      title: 'Architecture & Cloud',
      icon: 'fa-solid fa-cloud',
      skills: [
        'Microservices',
        'REST APIs',
        'AWS Basics',
        'Agile',
        'Scrum'
      ]
    },
    {
      title: 'AI & Generative AI',
      icon: 'fa-solid fa-wand-magic-sparkles',
      note: 'Currently learning and applying these skills in Portfolio Watch.',
      skills: [
        'Google Gemini API',
        'LLM API Integration',
        'Prompt Design'
      ]
    }
  ];
}

