<?php

namespace App\Http\Controllers;

use App\Models\StudentModel;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StudentController extends Controller
{
    public function index(){
        $students = StudentModel::all();
        // dd($students);
        // return Inertia::render('Student/index');
        return Inertia::render('Student/index', ['students' => $students]);
    }
    public function create(){
        return Inertia::render('Student/Create');
    }
    // public function store(Request $request){
    //     \App\Models\StudentModel::create($request->all());
    //         // 'name' => $request->name,
    //         // 'email' => $request->email,
    //         // 'password' => bcrypt($request->password),
    //         return redirect()->route('student.index')->with('success', 'Student created successfully.');
    public function store(Request $request){
    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|email|unique:students',
        'password' => 'required|string|min:6',
    ]);

    StudentModel::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => bcrypt($request->password), // Hash the password
    ]);

    return redirect()->route('student.index')->with('success', 'Student created successfully.');
    }

    public function edit($id){
        $student = StudentModel::findOrFail($id);
        return Inertia::render('Student/Edit', ['student' => $student]);
    }

    public function update(Request $request, $id){
        $student = StudentModel::findOrFail($id);
        $student->update([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt($request->password), // Hash the password
        ]);
        return redirect()->route('student.index')->with('success', 'Student updated successfully.');
    }

    public function destroy($id){
        $student = StudentModel::findOrFail($id);
        $student->delete();
        return redirect()->route('student.index')->with('success', 'Student deleted successfully.');
    }


}