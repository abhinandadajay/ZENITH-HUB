import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer style="background: linear-gradient(135deg, #1e3a8a, #3b82f6); color: white; padding: 40px 0 20px 0; margin-top: 50px;">
      <div class="container">
        <div class="row">
          <div class="col-md-4 mb-4">
            <h3 style="font-family: 'Playfair Display', serif; color: white; margin-bottom: 20px;">ZENITH HUB</h3>
            <p style="color: #e2e8f0;">Your premier destination for martial arts equipment and training gear.</p>
            <div class="mt-3">
              <a href="#" class="text-white me-3" style="font-size: 20px;">📘</a>
              <a href="#" class="text-white me-3" style="font-size: 20px;">📷</a>
              <a href="#" class="text-white" style="font-size: 20px;">🐦</a>
            </div>
          </div>
          <div class="col-md-4 mb-4">
            <h5 style="color: white; margin-bottom: 20px;">Quick Links</h5>
            <ul class="list-unstyled">
              <li class="mb-2"><a routerLink="/home" style="color: #e2e8f0; text-decoration: none;">Home</a></li>
              <li class="mb-2"><a routerLink="/product" style="color: #e2e8f0; text-decoration: none;">Products</a></li>
              <li class="mb-2"><a routerLink="/about" style="color: #e2e8f0; text-decoration: none;">About</a></li>
              <li class="mb-2"><a routerLink="/contact" style="color: #e2e8f0; text-decoration: none;">Contact</a></li>
            </ul>
          </div>
          <div class="col-md-4 mb-4">
            <h5 style="color: white; margin-bottom: 20px;">Contact Info</h5>
            <p style="color: #e2e8f0; margin-bottom: 10px;">📍 123 Martial Arts Way<br>Combat City, MC 12345</p>
            <p style="color: #e2e8f0; margin-bottom: 10px;">📞 (555) 123-KICK</p>
            <p style="color: #e2e8f0;">✉️ info@zenithhub.com</p>
          </div>
        </div>
        <hr style="border-color: #60a5fa; margin: 30px 0 20px 0;">
        <div class="text-center">
          <p style="color: #cbd5e1; margin: 0;">&copy; 2024 ZENITH HUB. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `
})
export class Footer { }