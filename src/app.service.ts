import { Injectable, NotFoundException } from '@nestjs/common';
import { Student, OptionalStudent } from './types/index';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class AppService {
  private readonly filePath = path.join(process.cwd(), 'db', 'student.json');

  // Faylni o‘qish
  private readFile(): Student[] {
    if (!fs.existsSync(this.filePath)) {
      return [];
    }
    const data = fs.readFileSync(this.filePath, 'utf-8');
    return JSON.parse(data);
  }

  // Faylga yozish
  private writeFile(data: Student[]) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  // CREATE
  create(student: Student) {
    const students = this.readFile();
    const newId = students.length ? students[students.length - 1].id + 1 : 1;

    const newUser = { ...student, id: newId };
    students.push(newUser);

    this.writeFile(students);

    return {
      success: true,
      message: 'Student created successfully',
      data: newUser,
    };
  }

  // GET ALL
  getAll() {
    return this.readFile();
  }

  // GET ONE
  getOne(id: number) {
    const students = this.readFile();
    const user = students.find((el) => el.id == id);

    if (!user) {
      throw new NotFoundException('Student not found');
    }

    return { success: true, data: user };
  }

  // UPDATE
  update(data: OptionalStudent) {
    const users = this.readFile();
    const index = users.findIndex((el) => el.id === data.id);

    if (index === -1) {
      return { success: false, message: 'Student not found' };
    }

    users[index] = { ...users[index], ...data };

    this.writeFile(users);

    return { success: true, message: 'Student updated', data: users[index] };
  }

  // DELETE
  delete(id: number) {
    const users = this.readFile();
    const index = users.findIndex((el) => el.id === id);

    if (index === -1) {
      return { success: false, message: 'Student not found' };
    }

    users.splice(index, 1);
    this.writeFile(users);

    return { success: true, message: 'Student deleted successfully' };
  }
}
