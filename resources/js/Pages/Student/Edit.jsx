import { useForm } from '@inertiajs/react';

export default function Create(student) {
    const { data, setData, put } = useForm({
        name: student.name || '',
        email: student.email || '',
        password: student.password || '',
    });

    console.log("data",data);

    function submit(e) {
        e.preventDefault();
        post('/student');
    }

    return (
        <form onSubmit={submit}>
            <input
                value={data.name}
                onChange={e => setData('name', e.target.value)}
            />

            <input
                value={data.email}
                onChange={e => setData('email', e.target.value)}
            />  
            <input 
                value={data.password}   
                onChange={e => setData('password', e.target.value)}
            />

            <button type="submit">
                Create
            </button>
        </form>
    );
}