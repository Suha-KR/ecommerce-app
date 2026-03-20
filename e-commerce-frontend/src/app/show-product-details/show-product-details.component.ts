import { Component, OnInit } from '@angular/core';
import { ProductService } from '../_services/product.service';
import { Product } from '../_model/product.model';
import { HttpErrorResponse } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { ShowProductImagesDialogComponent } from '../show-product-images-dialog/show-product-images-dialog.component';
import { ImageProcessingService } from '../image-processing.service';
import { map } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-show-product-details',
  templateUrl: './show-product-details.component.html',
  styleUrls: ['./show-product-details.component.css']
})
export class ShowProductDetailsComponent implements OnInit {

productDetails:Product[]=[]; 
 displayedColumns: string[] = ['Id', 'Product Name', 'description', 'Product Discounted Price', 'Product Actual Price','Actions'];


  constructor(private productService :ProductService,
              public imagesDialog: MatDialog,
              private imageProcessingService:ImageProcessingService,
              private router:Router
  ){}
  ngOnInit(): void {
    this.getAllProducts();
  }
    
public getAllProducts(){
  this.productService.getAllProducts()
  .pipe(
    map((x:Product[],i)=>x.map((product:Product)=>this.imageProcessingService.createImages(product)))
  )
   .subscribe(
      (resp: Product[]) => {
        // Merge local "display" data if available
        this.productDetails = resp.map(product => {
          const localData = localStorage.getItem(`displayData_${product.productName}`);
          if (localData) {
            const parsed = JSON.parse(localData);
            return {
              ...product,
              productDiscountedPrice: parsed.displayDiscountedPrice || product.productDiscountedPrice,
              productActualPrice: parsed.displayActualPrice || product.productActualPrice
            };
          }
          return product;
        });
      },
      (error: HttpErrorResponse) => {
        console.log(error);
      }
    );
}
deleteProduct(productId:number){
  this.productService.deleteProduct(productId).subscribe(
    (resp)=>{
      this.getAllProducts();
    },
    (error:HttpErrorResponse)=>{
      console.log(error)
    }
  );
  
}

showImages(product:Product){
   console.log(product);
   this.imagesDialog.open(ShowProductImagesDialogComponent,{
    data:{
      images:product.productImages
    },
    height:'500px',
    width:'800px'
   });
}

editProductDetails(productId:number){
this.router.navigate(['/addNewProduct', {productId:productId}]);
}

}