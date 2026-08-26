import { Pipe, PipeTransform } from '@angular/core';
import { HeroColor, ColorMap } from '../interfaces/hero.interface';

@Pipe({
  name: 'heroTextColor',
})
export class HeroTextColorPipe implements PipeTransform {
  transform(color: HeroColor): string {
    return ColorMap[color];
  }
}
