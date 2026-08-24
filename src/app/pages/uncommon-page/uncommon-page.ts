import { Component, signal } from '@angular/core';
import { Card } from '../../components/card/card';
import {
  AsyncPipe,
  I18nPluralPipe,
  I18nSelectPipe,
  JsonPipe,
  KeyValuePipe,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import {interval, map, tap} from 'rxjs';

const client1 = {
  name: 'Rodrigo',
  gender: 'male',
  age: 28,
  address: 'Buenos Aires, Argentina',
};

const client2 = {
  name: 'Sofía',
  gender: 'female',
  age: 25,
  address: 'Buenos Aires, Argentina',
};

@Component({
  selector: 'app-uncommon-page',
  imports: [
    AsyncPipe,
    Card,
    I18nPluralPipe,
    I18nSelectPipe,
    JsonPipe,
    KeyValuePipe,
    SlicePipe,
    TitleCasePipe,
    UpperCasePipe,
  ],
  templateUrl: './uncommon-page.html',
})
export default class UncommonPage {
  // i18n Select
  client = signal(client1);

  invitationMap = {
    male: 'invitarlo',
    female: 'invitarla',
  };

  changeClient() {
    if (this.client() === client1) {
      this.client.set(client2);
      return;
    }
    this.client.set(client1);
  }

  // i18n Plural
  clients = signal([
    'María',
    'Pedro',
    'Fernando',
    'Melissa',
    'Natalia',
    'Andrea',
    'Juan',
    'Carlos',
  ]);

  clientsMap = signal({
    '=0': 'no hay personas',
    '=1': 'hay 1 persona',
    other: 'hay # personas',
  });

  removeClient() {
    this.clients.update((prev) => prev.slice(1));
  }

  // KeyValue Pipe
  profile = {
    name: 'Rodrigo',
    age: 28,
    address: 'Buenos Aires, Argentina',
  };

  // Async Pipe
  promiseValue: Promise<string> = new Promise((resolve, reject) => {
    setTimeout(() => {
      // resolve('Tenemos data en la promesa.');
      reject("Tenemos un error en la data.");
      console.log('Promesa finalizada.');
    }, 3500);
  });

  // Async Pipe (with Observables)
  myObservableTimer = interval(2000).pipe(
    map(value => value + 1),
    tap((value) => console.log('tap:', value))
  );
}
