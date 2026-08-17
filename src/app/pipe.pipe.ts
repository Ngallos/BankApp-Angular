import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pipe'
})
export class PipePipe implements PipeTransform {
  a: number = 0.259;
  
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
