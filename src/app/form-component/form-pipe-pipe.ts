import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formPipe',
  standalone: false
})
export class FormPipePipe implements PipeTransform {

  transform(): number {
    return Math.floor(1000 + Math.random() * 9000);
  }

}
