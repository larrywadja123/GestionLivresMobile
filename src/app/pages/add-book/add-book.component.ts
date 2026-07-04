import { Component, NO_ERRORS_SCHEMA, OnInit } from '@angular/core';
import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  RouterExtensions
} from '@nativescript/angular';

import { ApiService } from '~/services/api.service';
import { Book } from '~/models/book';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [NativeScriptCommonModule, NativeScriptFormsModule],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './add-book.component.html'
})
export class AddBookComponent implements OnInit {

  book: Book = {
    title: '',
    author: '',
    year: new Date().getFullYear(),
    status: 'À lire',
    comment: ''
  };

  saving = false;

  constructor(
    private api: ApiService,
    private router: RouterExtensions
  ) {}

  ngOnInit(): void {
    if (!this.api.isLoggedIn()) {
      this.router.navigate(['/login'], {
        clearHistory: true
      });
    }
  }

  async save() {

    if (
      !this.book.title ||
      !this.book.author ||
      !this.book.status
    ) {
      alert('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    if (
      !this.book.year ||
      Number.isNaN(Number(this.book.year))
    ) {
      alert('L’année doit être numérique.');
      return;
    }

    this.saving = true;

    try {

      await this.api.addBook({
        title: this.book.title,
        author: this.book.author,
        year: Number(this.book.year),
        status: this.book.status,
        comment: this.book.comment
      });

      alert('Le livre a été ajouté avec succès.');

      await this.router.navigate(
        ['/books'],
        { clearHistory: true }
      );

    } catch (error: any) {

      console.log(error);

      alert(
        error?.message ||
        'Impossible d’ajouter le livre.'
      );

    } finally {
      this.saving = false;
    }
  }

  cancel() {
    this.router.navigate(
      ['/books'],
      { clearHistory: true }
    );
  }
}