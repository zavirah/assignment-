class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(`Hello ${this.name}, you're welcome to our class!`);
  }
}

const message = new Greeter("Zavirah");
message.greet()

import { Greeter } from './module.js';

const greeter = new Greeter();
console.log(greeter.greet('Dominique'));
