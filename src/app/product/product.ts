import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
  constructor(private cartService: CartService) {}
  
  products = [
    { id: 1, name: 'Kumite Dress', price: 89.99, image: 'https://i.pinimg.com/736x/a3/14/be/a314beecea0051831655ca5a33a08188.jpg', brand: 'ZENITH' },
    { id: 2, name: 'Nutrition Powder', price: 45.99, image: 'https://i.pinimg.com/1200x/9c/1e/b2/9c1eb29a4ac2c436e8e68268c2667b63.jpg', brand: 'POWER' },
    { id: 3, name: 'Kata Dress', price: 95.99, image: 'https://i.pinimg.com/736x/3c/2f/99/3c2f99a796548b6f4fba1f5729fb5ecf.jpg', brand: 'ZENITH' },
    { id: 4, name: 'Blue Belt', price: 25.99, image: 'https://i.pinimg.com/736x/0f/76/3a/0f763a399ffc7e989b17e458c1f3227f.jpg', brand: 'MASTER' },
    { id: 5, name: 'Red Belt', price: 29.99, image: 'https://i.pinimg.com/1200x/75/b0/0d/75b00d9d2bd43861b6bb4d690b545669.jpg', brand: 'MASTER' },
    { id: 6, name: 'Training Gloves', price: 39.99, image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400&h=400&fit=crop&crop=center', brand: 'FIGHT' },
    { id: 7, name: 'Chest Guard', price: 65.99, image: 'https://i.pinimg.com/474x/36/88/38/36883864daa6e415c196098f9db8c39f.jpg', brand: 'PROTECT' },
    { id: 8, name: 'Mouth Guard', price: 15.99, image: 'https://i.pinimg.com/736x/ab/0f/aa/ab0faa89d743d6c256471e5806644cce.jpg', brand: 'SAFE' },
    { id: 9, name: 'Shin Guard', price: 49.99, image: 'https://i.pinimg.com/736x/a2/a1/3b/a2a13bfd46f646794f54c21e3fee9cc8.jpg', brand: 'PROTECT' },
    { id: 10, name: 'Head Protector', price: 75.99, image: 'https://i.pinimg.com/736x/d7/03/f7/d703f7927795c38d142a9901108f83ab.jpg', brand: 'SAFE' },
    { id: 11, name: 'Training Mat', price: 120.99, image: 'https://i.pinimg.com/1200x/f4/ef/43/f4ef431b69cedceb933ae247c3f2cf58.jpg', brand: 'DOJO' },
    { id: 12, name: 'Water Bottle', price: 19.99, image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop&crop=center', brand: 'HYDRO' },
    { id: 13, name: 'Black Belt', price: 35.99, image: 'https://images.unsplash.com/photo-1549476464-37392f717541?w=400&h=400&fit=crop&crop=center', brand: 'MASTER' },
    { id: 14, name: 'Karate Gi', price: 110.99, image: 'https://i.pinimg.com/736x/48/3e/d1/483ed10eba3de33b40ce02ff54388b9a.jpg', brand: 'ZENITH' },
    { id: 15, name: 'Focus Mitts', price: 55.99, image: 'https://i.pinimg.com/1200x/ed/97/5b/ed975b4da89213b57b5701edd79894fa.jpg', brand: 'TRAIN' },
    { id: 16, name: 'Knee Pads', price: 32.99, image: 'https://i.pinimg.com/736x/0a/53/91/0a53917ed0284235261287cb3a26c5c8.jpg', brand: 'PROTECT' },
    { id: 17, name: 'Hand Wraps', price: 12.99, image: 'https://i.pinimg.com/736x/ca/d0/bb/cad0bbf2c24ecc75d3376270f68a26f3.jpg', brand: 'WRAP' },
    { id: 18, name: 'Punching Bag', price: 199.99, image: 'https://i.pinimg.com/1200x/25/4f/59/254f594fa08fc9bad1d8451b8075d42d.jpg', brand: 'HEAVY' },
    { id: 19, name: 'Speed Rope', price: 24.99, image: 'https://i.pinimg.com/736x/18/f2/f9/18f2f9f9cbdb8d2bf5d5707afb42d590.jpg', brand: 'CARDIO' },
    { id: 20, name: 'Groin Guard', price: 42.99, image: 'https://i.pinimg.com/736x/65/45/cc/6545cc9e98390ecff420d245fadfcb6f.jpg', brand: 'PROTECT' },
    { id: 21, name: 'Foot Guards', price: 38.99, image: 'https://i.pinimg.com/736x/63/96/e7/6396e7c8ffa93cc8c836dbf08dc064ac.jpg', brand: 'SAFE' },
    { id: 22, name: 'Training Sword', price: 85.99, image: 'https://i.pinimg.com/1200x/dd/55/94/dd5594b0f7b9ca3ec07ea433d5174dfa.jpg', brand: 'BLADE' },
    { id: 23, name: 'Meditation Cushion', price: 45.99, image: 'https://i.pinimg.com/736x/d1/00/cc/d100cc394d9769fdf41ba84d8350cce9.jpg', brand: 'ZEN' },
    { id: 24, name: 'Gym Towel', price: 16.99, image: 'https://i.pinimg.com/736x/0c/7e/e4/0c7ee487818d55370caf8bce5ba159d4.jpg', brand: 'CLEAN' },
    { id: 25, name: 'Protein Shaker', price: 22.99, image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=400&fit=crop&crop=center', brand: 'MIX' }
  ];

  addToCart(product: any) {
    console.log('Adding to cart:', product);
    this.cartService.addToCart(product);
    console.log('Cart updated');
    alert(`${product.name} added to cart!`);
  }
}