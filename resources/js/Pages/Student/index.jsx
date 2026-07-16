import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, Head, useForm, router } from '@inertiajs/react';

function Index({ students }) { 
    console.log("data",students)
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Student List
                </h2>
            }
        >
            <Head title="Students" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 bg-white">

                            
                            {/* Create New Student Button */}
                            <div className="mb-4 flex justify-end">
                                <Link
                                    href="/student/create"
                                    className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-700"
                                >
                                    Create New Student
                                </Link>
                            </div>

                            {/* Student Table */}
                            <table className="min-w-full border border-gray-300">
                                <thead>
                                    <tr className="bg-gray-100">
                                        <th className="border px-4 py-2">Name</th>
                                        <th className="border px-4 py-2">Email</th>
                                        <th className="border px-4 py-2">Password</th>
                                        <th className="border px-4 py-2" colSpan="2">Action</th>  {/* FIXED: Added colSpan="2" */}
                                    </tr>
                                </thead>

                                <tbody>
                                    {students && students.length > 0 ? (
                                        students.map((student) => (
                                            <tr key={student.id}>
                                                <td className="border px-4 py-2">
                                                    {student.name}
                                                </td>
                                                <td className="border px-4 py-2">
                                                    {student.email}
                                                </td>
                                                <td className="border px-4 py-2">
                                                    {student.password}
                                                </td>
                                                <td className="border px-4 py-2">
                                                    <Link
                                                        href={route('student.edit', { id: student.id })}
                                                        className="text-blue-600 hover:text-blue-900 mr-5"
                                                    >
                                                        Edit
                                                    </Link>

                                                    <Link
                                                        href="#"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            if (confirm('Are you sure you want to delete this student?')) {
                                                                router.visit(route('student.destroy', { id: student.id }), {
                                                                    method: 'delete',
                                                                });
                                                            }
                                                        }}
                                                        as="button"
                                                        className="text-red-600 hover:text-red-900 ml-2"
                                                    >
                                                        Delete
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="4"  // FIXED: Changed from "3" to "4"
                                                className="border px-4 py-2 text-center"
                                            >
                                                No students found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>

                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

export default Index;