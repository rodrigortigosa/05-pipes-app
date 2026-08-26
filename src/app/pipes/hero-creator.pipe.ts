import { Pipe, PipeTransform } from '@angular/core';
import {Creator} from '../interfaces/hero.interface';

@Pipe({
  name: 'heroCreator'
})

export class HeroCreatorPipe implements PipeTransform {
  transform(creator: number): string {
    return Creator[creator];
  }
}
