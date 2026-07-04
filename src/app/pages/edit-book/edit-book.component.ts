import {
  Component,
  NO_ERRORS_SCHEMA,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { ActivatedRoute } from '@angular/router';

import {
  NativeScriptCommonModule,
  NativeScriptFormsModule,
  RouterExtensions
} from '@nativescript/angular';

import { ApiService } from '~/services/api.service';
import { Book } from '~/models/book';

@Component({
  selector: 'app-edit-book',
  standalone: true,
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule
  ],
  schemas: [
    NO_ERRORS_SCHEMA
  ],
  templateUrl:
    './edit-book.component.html'
})
export class EditBookComponent
  implements OnInit {

  book: Book = {
    title: '',
    author: '',
    year: new Date().getFullYear(),
    status: '',
    comment: ''
  };

  loading = false;
  saving = false;
  error = '';

  private bookId = '';

  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private router: RouterExtensions,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    if (!this.api.isLoggedIn()) {

      this.router.navigate(
        ['/login'],
        {
          clearHistory: true
        }
      );

      return;
    }

    this.bookId =
      this.route.snapshot
        .paramMap
        .get('id') || '';

    console.log(
      'EDIT BOOK ID =',
      this.bookId
    );

    this.loadBook();
  }

  async loadBook() {

    if (!this.bookId) {

      this.error =
        'Livre introuvable.';

      return;
    }

    this.loading = true;
    this.error = '';

    this.cdr.detectChanges();

    try {

      this.book =
        await this.api.getBook(
          this.bookId
        );

      console.log(
        'EDIT BOOK =',
        this.book
      );

    } catch (error: any) {

      console.log(error);

      this.error =
        error?.message ||
        'Livre introuvable.';

    } finally {

      this.loading = false;

      this.cdr.detectChanges();
    }
  }

  async save() {

    if (
      !this.book.title ||
      !this.book.author ||
      !this.book.status
    ) {

      alert(
        'Veuillez remplir tous les champs obligatoires.'
      );

      return;
    }

    if (
      !this.book.year ||
      Number.isNaN(
        Number(this.book.year)
      )
    ) {

      alert(
        'L’année doit être numérique.'
      );

      return;
    }

    this.saving = true;

    this.cdr.detectChanges();

    try {

      await this.api.updateBook(
        this.bookId,
        {
          ...this.book,
          year: Number(
            this.book.year
          )
        }
      );

      alert(
        'Le livre a été modifié avec succès.'
      );

      await this.router.navigate(
        [
          '/book',
          this.bookId
        ],
        {
          clearHistory: true
        }
      );

    } catch (error: any) {

      console.log(error);

      alert(
        error?.message ||
        'Modification impossible.'
      );

    } finally {

      this.saving = false;

      this.cdr.detectChanges();
    }
  }

  cancel() {

    this.router.navigate(
      [
        '/book',
        this.bookId
      ],
      {
        clearHistory: true
      }
    );
  }
}