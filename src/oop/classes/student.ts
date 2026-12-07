// 1.2 Oddiy class: Student
export class Student {
  firstName: string;
  lastName: string;
  grade: number;

  constructor(firstName: string, lastName: string, grade: number) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.grade = grade;
  }

  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  changeGrade(newGrade: number): void {
    this.grade = newGrade;
  }
}
