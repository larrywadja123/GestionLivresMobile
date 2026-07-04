import {
  Component,
  NO_ERRORS_SCHEMA,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { ActivatedRoute } from '@angular/router';

import {
  NativeScriptCommonModule,
  RouterExtensions
} from '@nativescript/angular';

import { confirm } from '@nativescript/core';

import { ApiService } from '~/services/api.service';
import { Book } from '~/models/book';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [
    NativeScriptCommonModule
  ],
  schemas: [
    NO_ERRORS_SCHEMA
  ],
  templateUrl:
    './book-detail.component.html'
})
export class BookDetailComponent
  implements OnInit {

  book?: Book;

  loading = false;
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
      'BOOK ID =',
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
    this.cdr.detectChanges();

    try {

      this.book =
        await this.api.getBook(
          this.bookId
        );

      console.log(
        'BOOK =',
        this.book
      );

    } catch (error: any) {

      console.log(error);

      this.error =
        error?.message ||
        'Livre introuvable.';

    } finally {

      this.loading = false;

      // force le rafraîchissement de l'écran
      this.cdr.detectChanges();
    }
  }

  edit() {

    this.router.navigate(
      [
        '/edit-book',
        this.bookId
      ]
    );
  }

  async deleteBook() {

    const accepted =
      await confirm({
        title:
          'Supprimer le livre',
        message:
          'Voulez-vous vraiment supprimer ce livre ?',
        okButtonText:
          'Supprimer',
        cancelButtonText:
          'Annuler'
      });

    if (!accepted) {
      return;
    }

    try {

      await this.api.deleteBook(
        this.bookId
      );

      alert(
        'Le livre a été supprimé.'
      );

      await this.router.navigate(
        ['/books'],
        {
          clearHistory:
            true
        }
      );

    } catch (error: any) {

      alert(
        error?.message ||
        'Suppression impossible.'
      );
    }
  }

  back() {

    this.router.navigate(
      ['/books'],
      {
        clearHistory:
          true
      }
    );
  }
}