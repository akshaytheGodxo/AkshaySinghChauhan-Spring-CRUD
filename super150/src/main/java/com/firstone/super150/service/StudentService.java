package com.firstone.super150.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.firstone.super150.entitiy.Student;
import com.firstone.super150.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<Student> findAll() {
        return studentRepository.findAll();
    }

    public Optional<Student> findById(Integer id) {
        return studentRepository.findById(id);
    }

    public Student create(Student student) {
        return studentRepository.save(student);
    }

    public Optional<Student> update(Integer id, Student student) {
        Optional<Student> existing = studentRepository.findById(id);
        if (existing.isPresent()) {
            student.setId(id);
            studentRepository.save(student);
            return Optional.of(student);
        }
        return Optional.empty();
    }

    public boolean delete(Integer id) {
        return studentRepository.deleteById(id);
    }
}
