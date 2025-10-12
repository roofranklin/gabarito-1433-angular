import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AvailabilityPipe } from '../../pipes/availability.pipe';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, AvailabilityPipe],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
})
export class ProductDetailComponent implements OnChanges, OnDestroy {
  @Input() product: any;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['product']) {
      console.log('Produto mudou!', changes['product'].currentValue);
    }
  }

  ngOnDestroy() {
    console.log('Componente de detalhe destruído! Limpando...');
  }
}
