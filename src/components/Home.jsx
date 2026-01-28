import { Link } from "react-router-dom";

export default function Home() {
    return (
        <section className="flex flex-col items-center justify-center text-center py-10">
            <h1 className="text-4xl font-bold mb-6">Відомий художник: Вінсент ван Гог</h1>
            <nav className="flex flex-col gap-3">
                <Link className="text-blue-600 hover:underline" to="/biography">
                    Біографія
                </Link>
                <Link className="text-blue-600 hover:underline" to="/famous-painting">
                    Найвідоміша картина
                </Link>
                <Link className="text-blue-600 hover:underline" to="/gallery">
                    Галерея картин
                </Link>
            </nav>
        </section>
    );
}
