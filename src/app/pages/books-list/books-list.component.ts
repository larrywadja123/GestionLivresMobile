import {
  Component,
  NO_ERRORS_SCHEMA,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  NativeScriptCommonModule,
  RouterExtensions
} from '@nativescript/angular';

import { ApiService } from '~/services/api.service';
import { Book } from '~/models/book';

@Component({
  selector: 'app-books-list',
  standalone: true,
  imports: [
    NativeScriptCommonModule
  ],
  schemas: [
    NO_ERRORS_SCHEMA
  ],
  templateUrl:
    './books-list.component.html'
})
export class BooksListComponent
  implements OnInit {

  books: Book[] = [];
  loading = false;
  error = '';

  constructor(
    public api: ApiService,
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

    queueMicrotask(() => {
      this.loadBooks();
    });
  }

  async loadBooks() {

    this.loading = true;
    this.cdr.detectChanges();

    this.error = '';

    try {

      this.books =
        await this.api.getBooks();

    } catch (error: any) {

      console.log(error);

      this.error =
        error?.message ||
        'Impossible de charger les livres.';

    } finally {

      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  openBook(book: Book) {

    const id =
      this.api.getBookId(book);

    if (id) {

      this.router.navigate(
        ['/book', id]
      );
    }
  }

  addBook() {

    this.router.navigate(
      ['/add-book']
    );
  }

  logout() {

    this.api.logout();

    this.router.navigate(
      ['/login'],
      {
        clearHistory: true
      }
    );
  }
}