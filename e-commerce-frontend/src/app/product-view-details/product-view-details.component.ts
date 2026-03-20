import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../_model/product.model';

@Component({
  selector: 'app-product-view-details',
  templateUrl: './product-view-details.component.html',
  styleUrls: ['./product-view-details.component.css']
})
export class ProductViewDetailsComponent implements OnInit
 {
  selectedProductIndex=0;
  product!:Product;

  constructor(private activatedRoute:ActivatedRoute){}


  ngOnInit(): void {
    this.product=this.activatedRoute.snapshot.data['product'];

    const localData = localStorage.getItem(`displayData_${this.product.productName}`);
    if (localData) {
      const parsed = JSON.parse(localData);
      this.product.productDiscountedPrice = parsed.displayDiscountedPrice || this.product.productDiscountedPrice;
      this.product.productActualPrice = parsed.displayActualPrice || this.product.productActualPrice;
    }
    console.log(this.product);
  }

  
changeIndex(index: number){
this.selectedProductIndex=index;
}

}
