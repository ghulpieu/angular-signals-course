import { Pipe, PipeTransform } from '@angular/core';

export function pxToRem(px: number, base = 16): string {
  return `${px / base}rem`;
}

@Pipe({
  name: 'pxToRem',
})
export class PxToRemPipe implements PipeTransform {
  transform(value: number, base = 16): string {
    return pxToRem(value, base);
  }
}
