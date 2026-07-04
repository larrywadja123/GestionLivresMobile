import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.component')
        .then(m => m.LoginComponent)
  },

  {
    path: 'books',
    loadComponent: () =>
      import('./pages/books-list/books-list.component')
        .then(m => m.BooksListComponent)
  },

  {
    path: 'add-book',
    loadComponent: () =>
      import('./pages/add-book/add-book.component')
        .then(m => m.AddBookComponent)
  },

  {
    path: 'book/:id',
    loadComponent: () =>
      import('./pages/book-detail/book-detail.component')
        .then(m => m.BookDetailComponent)
  },

  {
    path: 'edit-book/:id',
    loadComponent: () =>
      import('./pages/edit-book/edit-book.component')
        .then(m => m.EditBookComponent)
  }

];