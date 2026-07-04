import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
import { Book } from '~/models/book';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://10.0.2.2:8000';

  private tokenKey = 'auth_token';
  private sessionKey = 'auth_session';

  get token(): string {
    return ApplicationSettings.getString(
      this.tokenKey,
      ''
    );
  }

  isLoggedIn(): boolean {
    return !!this.token;
  }

  logout(): void {

    ApplicationSettings.remove(
      this.tokenKey
    );

    ApplicationSettings.remove(
      this.sessionKey
    );
  }

  async login(
    email: string,
    password: string
  ): Promise<void> {

    const response = await fetch(
      `${this.apiUrl}/auth/login`,
      {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      }
    );

    const data =
      await response.json();

    const token =
      data.access_token;

    if (!token) {
      throw new Error(
        data.detail ||
        'Token non reçu'
      );
    }

    ApplicationSettings.setString(
      this.tokenKey,
      token
    );

    ApplicationSettings.setBoolean(
      this.sessionKey,
      true
    );
  }

  async getBooks(): Promise<Book[]> {

    const response =
      await fetch(
        `${this.apiUrl}/books`,
        {
          method: 'GET',
          headers: {
            Authorization:
              `Bearer ${this.token}`,
            Accept:
              'application/json'
          }
        }
      );

    const text =
      await response.text();

    if (!response.ok) {

      throw new Error(
        text ||
        `Erreur ${response.status}`
      );
    }

    if (!text) {
      return [];
    }

    return JSON.parse(
      text
    );
  }

  async getBook(
    id: string
  ): Promise<Book> {

    const response =
      await fetch(
        `${this.apiUrl}/books/${id}`,
        {
          method: 'GET',
          headers: {
            Authorization:
              `Bearer ${this.token}`,
            Accept:
              'application/json'
          }
        }
      );

    const text =
      await response.text();

    if (!response.ok) {

      throw new Error(
        text ||
        `Erreur ${response.status}`
      );
    }

    if (!text) {

      throw new Error(
        'Livre introuvable.'
      );
    }

    return JSON.parse(
      text
    );
  }

  async addBook(
    book: Book
  ): Promise<Book> {

    const response =
      await fetch(
        `${this.apiUrl}/books`,
        {
          method: 'POST',
          headers: {
            Authorization:
              `Bearer ${this.token}`,
            'Content-Type':
              'application/json'
          },
          body: JSON.stringify(
            book
          )
        }
      );

    const text =
      await response.text();

    if (!response.ok) {

      throw new Error(
        text ||
        `Erreur ${response.status}`
      );
    }

    return JSON.parse(
      text
    );
  }

  async updateBook(
    id: string,
    book: Book
  ): Promise<Book> {

    const response =
      await fetch(
        `${this.apiUrl}/books/${id}`,
        {
          method: 'PUT',
          headers: {
            Authorization:
              `Bearer ${this.token}`,
            'Content-Type':
              'application/json'
          },
          body: JSON.stringify(
            book
          )
        }
      );

    const text =
      await response.text();

    if (!response.ok) {

      throw new Error(
        text ||
        `Erreur ${response.status}`
      );
    }

    return JSON.parse(
      text
    );
  }

  async deleteBook(
    id: string
  ): Promise<void> {

    const response =
      await fetch(
        `${this.apiUrl}/books/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization:
              `Bearer ${this.token}`
          }
        }
      );

    if (!response.ok) {

      const text =
        await response.text();

      throw new Error(
        text ||
        `Erreur ${response.status}`
      );
    }
  }

  getBookId(
    book: Book
  ): string {

    return String(
      book.id ?? ''
    );
  }
}