import { Component } from '@angular/core';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-info',
  standalone: false,
  templateUrl: './info.html',
  styleUrl: './info.sass',
})
export class Info {

  constructor(public language: LanguageService) {}
}