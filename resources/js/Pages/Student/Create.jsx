import { useForm } from '@inertiajs/react';

export default function Create() {
    const { data, setData, post } = useForm({
        name: '',
        email: '',
        password: '',
    });

    function submit(e) {
        e.preventDefault();
        post('/student');
    }

    return (
        <form onSubmit={submit}>
            <div>
                <label htmlFor="name">Name</label>
                <input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                />
            </div>

            <div>
                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                />
            </div>

            <div>
                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                />
            </div>

            <button type="submit">
                Create
            </button>
        </form>
    );
}