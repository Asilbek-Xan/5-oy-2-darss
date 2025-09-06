class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  getWidth() {
    return this.width;
  }

  getHeight() {
    return this.height;
  }

  setSides(a, b) {
    this.width = a;
    this.height = b;
  }

  get perimeter() {
    return 2 * (this.width + this.height);
  }

  get area() {
    return this.width * this.height;
  }
}

const rect = new Rectangle(4, 5);
console.log(rect.getWidth());
console.log(rect.getHeight());
console.log(rect.perimeter);
console.log(rect.area);





class Triangle {
  constructor(leftSide, rightSide, width) {
    this.leftSide = leftSide;
    this.rightSide = rightSide;
    this.width = width;
  }

  getLeftSide() {
    return this.leftSide;
  }

  getRightSide() {
    return this.rightSide;
  }

  getWidth() {
    return this.width;
  }

  setSides(a, b, c) {
    this.leftSide = a;
    this.rightSide = b;
    this.width = c;
  }
}

const tri = new Triangle(3, 4, 5);
console.log(tri.getLeftSide());
console.log(tri.getRightSide());
console.log(tri.getWidth());





class Employee {
  constructor(id, firstName, lastName, salary) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.salary = salary;
  }

  getId() { return this.id; }
  getFirstName() { return this.firstName; }
  getLastName() { return this.lastName; }
  getSalary() { return this.salary; }

  setId(id) { this.id = id; }
  setFirstName(fName) { this.firstName = fName; }
  setLastName(lName) { this.lastName = lName; }
  setSalary(s) { this.salary = s; }

  getFullName() { return `${this.firstName} ${this.lastName}`; }
  getAnnualSalary() { return this.salary * 12; }
  raiseSalary(percent) { this.salary += (this.salary * percent) / 100; return this.salary; }
}

const emp = new Employee(1, "John", "Doe", 3000);
console.log(emp.getFullName());
console.log(emp.getSalary());
console.log(emp.getAnnualSalary());
console.log(emp.raiseSalary(10));
console.log(emp.getSalary());





class CustomDate {
  constructor(day, month, year) {
    this.day = day;
    this.month = month;
    this.year = year;
  }

  getDay() { return this.day; }
  getMonth() { return this.month; }
  getYear() { return this.year; }

  setDay(d) { this.day = d; }
  setMonth(m) { this.month = m; }
  setYear(y) { this.year = y; }

  getISOdate() {
    const d = String(this.day).padStart(2, "0");
    const m = String(this.month).padStart(2, "0");
    return `${d}-${m}-${this.year}`;
  }
}

const date = new CustomDate(12, 5, 2023);
console.log(date.getISOdate());

class Time {
  constructor(hour, minute, second) {
    this.hour = hour;
    this.minute = minute;
    this.second = second;
  }

  getHour() { return this.hour; }
  getMinute() { return this.minute; }
  getSecond() { return this.second; }

  setHour(h) { this.hour = h; }
  setMinute(m) { this.minute = m; }
  setSecond(s) { this.second = s; }

  nextSecond() {
    this.second++;
    if (this.second >= 60) { this.second = 0; this.minute++; if (this.minute >= 60) { this.minute = 0; this.hour = (this.hour + 1) % 24; } }
    return this.toString();
  }

  previousSecond() {
    this.second--;
    if (this.second < 0) { this.second = 59; this.minute--; if (this.minute < 0) { this.minute = 59; this.hour = (this.hour - 1 + 24) % 24; } }
    return this.toString();
  }

  toString() {
    return `${String(this.hour).padStart(2,"0")}:${String(this.minute).padStart(2,"0")}:${String(this.second).padStart(2,"0")}`;
  }
}

const time = new Time(6, 20, 10);
console.log(time.nextSecond());
console.log(time.previousSecond());





class Shape {
  constructor(color, filled) {
    this.color = color;
    this.filled = filled;
  }

  getColor() { return this.color; }
  setColor(c) { this.color = c; }
  isFilled() { return this.filled; }
  setFilled(f) { this.filled = f; }
}

class Circle extends Shape {
  constructor(color, filled, radius) {
    super(color, filled);
    this.radius = radius;
  }

  getRadius() { return this.radius; }
  setRadius(r) { this.radius = r; }

  getArea() { return Math.PI * this.radius ** 2; }
  getPerimeter() { return 2 * Math.PI * this.radius; }
}

class RectangleShape extends Shape {
  constructor(color, filled, width, height) {
    super(color, filled);
    this.width = width;
    this.height = height;
  }

  getWidth() { return this.width; }
  setWidth(w) { this.width = w; }

  getHeight() { return this.height; }
  setHeight(h) { this.height = h; }

  getArea() { return this.width * this.height; }
  getPerimeter() { return 2 * (this.width + this.height); }
}

const circle = new Circle("red", true, 5);
console.log(circle.getArea());
console.log(circle.getPerimeter());

const rectangle = new RectangleShape("blue", false, 4, 6);
console.log(rectangle.getArea());
console.log(rectangle.getPerimeter());




class Person {
  constructor(name, address) {
    this.name = name;
    this.address = address;
  }

  getName() { return this.name; }
  setName(n) { this.name = n; }

  getAddress() { return this.address; }
  setAddress(a) { this.address = a; }
}

class Student extends Person {
  constructor(name, address, faculty, year, university) {
    super(name, address);
    this.faculty = faculty;
    this.year = year;
    this.university = university;
  }

  getFaculty() { return this.faculty; }
  getYear() { return this.year; }
  getUniversity() { return this.university; }

  setFaculty(f) { this.faculty = f; }
  setYear(y) { this.year = y; }
  setUniversity(u) { this.university = u; }
}

class EmployeePerson extends Person {
  constructor(name, address, salary, work) {
    super(name, address);
    this.salary = salary;
    this.work = work;
  }

  getSalary() { return this.salary; }
  getWork() { return this.work; }

  setSalary(s) { this.salary = s; }
  setWork(w) { this.work = w; }
}

const student = new Student("Alice", "123 Street", "CS", 2, "MIT");
console.log(student.getName());
console.log(student.getFaculty());

const employeePerson = new EmployeePerson("Bob", "456 Avenue", 3000, "Developer");
console.log(employeePerson.getName());
console.log(employeePerson.getSalary());




class Animal {
  constructor(name, speed, weight) {
    this.name = name;
    this.speed = speed;
    this.weight = weight;
  }
}

class Mammal extends Animal {
  constructor(name, speed, weight, legs) {
    super(name, speed, weight);
    this.legs = legs;
  }

  getLegs() { return this.legs; }
  setLegs(l) { this.legs = l; }
}

class Cat extends Mammal {
  getSound() { return "Meow"; }
}

class Dog extends Mammal {
  getSound() { return "Woof"; }
}

class Fish extends Animal {
  constructor(name, speed, weight, size) {
    super(name, speed, weight);
    this.size = size;
  }

  getSize() { return this.size; }
  setSize(s) { this.size = s; }
}

class Whale extends Fish {
  getSound() { return "Poof"; }
}

class Shark extends Fish {
  getSound() { return "Sheef"; }
}

const cat = new Cat("Kitty", 10, 5, 4);
console.log(cat.getSound());
console.log(cat.getLegs());

const dog = new Dog("Buddy", 12, 10, 4);
console.log(dog.getSound());

const whale = new Whale("Willy", 8, 5000, "Large");
console.log(whale.getSound());

const shark = new Shark("Jaws", 15, 2000, "Medium");
console.log(shark.getSound());




Object.customKeys = function(obj) { return Object.keys(obj); };
Object.customValues = function(obj) { return Object.values(obj); };
Object.customEntries = function(obj) { return Object.entries(obj); };

Number.customIsInteger = function(n) { return Number.isInteger(n); };
Array.customIsArray = function(a) { return Array.isArray(a); };

Array.isNumberArray = function(arr) {
  if (!Array.isArray(arr)) throw new Error("Not an array");
  if (!arr.every(x => typeof x === "number")) throw new Error("All elements must be numbers");
  return true;
};

Array.sum = function(arr) { return arr.reduce((a, b) => a + b, 0); };
Array.max = function(arr) { return Math.max(...arr); };
Array.min = function(arr) { return Math.min(...arr); };

class PersonWealth {
  constructor(housePrice, housesNumber, carPrice, carsNumber, bankAccount) {
    this.housePrice = housePrice;
    this.housesNumber = housesNumber;
    this.carPrice = carPrice;
    this.carsNumber = carsNumber;
    this.bankAccount = bankAccount;
  }

  getWealth() {
    return (this.housePrice * this.housesNumber) + (this.carPrice * this.carsNumber) + this.bankAccount;
  }
}

class RichPerson extends PersonWealth {
  constructor(housePrice, housesNumber, carPrice, carsNumber, bankAccount, companyPrice, companiesNumber, inheritance) {
    super(housePrice, housesNumber, carPrice, carsNumber, bankAccount);
    this.companyPrice = companyPrice;
    this.companiesNumber = companiesNumber;
    this.inheritance = inheritance;
  }

  getWealth() {
    return super.getWealth() + (this.companyPrice * this.companiesNumber) + this.inheritance;
  }
}

const rich = new RichPerson(100000, 2, 50000, 1, 20000, 300000, 1, 50000);
console.log(rich.getWealth());
