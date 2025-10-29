import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'onSale',
  standalone: true
})
export class OnSalePipe implements PipeTransform {

  transform(value: unknown, customText?: string): string {
    return value ? (customText || 'EM PROMOÇÃO!') : '';
  }

}
