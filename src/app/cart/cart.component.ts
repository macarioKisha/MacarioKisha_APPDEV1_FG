import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterModule,RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-cart',
  imports: [RouterModule,CommonModule,RouterOutlet],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit{
  productId: number| null=null;
  product:any=null;
  products=[
    {id:1, name:"Ever Bilena Matte Lipstick",price:185, stock:350},
    {id:2, name:"Maybelline Baby Lips Lip Balm",price:129, stock:50},
    {id:3, name:"GRWM Lip Soothies",price:349, stock:15},
    {id:4, name:"Peripera Ink Velvet Tint",price:380, stock:10},
    {id:5, name:"Judydoll LipLiner InkDuo",price:1350, stock:100},
  ];

  constructor(private route:ActivatedRoute){}

   ngOnInit() {
      this.productId= Number(this.route.snapshot.paramMap.get('id'));
      this.product= this.products.find(p => p.id == this.productId)
    }

   cartTotalItems: number = 0;
  cartTotalPrice: number = 0;
  cartIngredients: string = '';

    orderName: string = '';
    orderNum: number = 0;
    orderIngredients: string = '';

    updateOrderDetails(newName: string, newNum: number, newIngredients: string) {
      this.orderName = newName;
      this.orderNum = Number(newNum);
      this.orderIngredients = newIngredients;
    }

  addToCart(product: any) {
    if (product.stock > 0) {
      this.cartTotalItems++;
      this.cartTotalPrice += product.price;
      product.stock--;
      this.cartIngredients += product.name + ', ';
    }
  };

  clearCart() {
    this.cartTotalItems = 0;
    this.cartTotalPrice = 0;
    this.cartIngredients = '';
  }
}
 