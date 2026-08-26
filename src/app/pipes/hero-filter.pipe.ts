import { Pipe, PipeTransform } from '@angular/core';
import { Hero } from '../interfaces/hero.interface';

@Pipe({
  name: 'heroFilter',
})
export class HeroFilterPipe implements PipeTransform {
  transform(heroes: Hero[], searchValue: string): Hero[] {
    if (!searchValue) return heroes;

    const normalizedSearchValue = searchValue.toLowerCase();

    return heroes.filter(hero => hero.name.toLowerCase().includes(normalizedSearchValue));
  }
}
