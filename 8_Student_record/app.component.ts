import { Component } from '@angular/core';

interface Student {
  id: number;
  name: string;
  branch: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {

  students: Student[] = [];
  name = '';
  branch = '';
  editId: number | null = null;

  addStudent() {
    if (this.name && this.branch) {
      this.students.push({
        id: Date.now(),
        name: this.name,
        branch: this.branch
      });
      this.clear();
    }
  }

  deleteStudent(id: number) {
    this.students = this.students.filter(s => s.id !== id);
  }

  editStudent(s: Student) {
    this.name = s.name;
    this.branch = s.branch;
    this.editId = s.id;
  }

  updateStudent() {
    this.students = this.students.map(s =>
      s.id === this.editId ? { ...s, name: this.name, branch: this.branch } : s
    );
    this.clear();
  }

  clear() {
    this.name = '';
    this.branch = '';
    this.editId = null;
  }
}