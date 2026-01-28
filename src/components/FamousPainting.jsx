export default function FamousPainting() {
    return (
        <section className="text-center py-10">
            <h2 className="text-3xl font-semibold mb-4">"Зоряна ніч"</h2>
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg"
                alt="Зоряна ніч"
                className="w-96 mx-auto rounded-xl shadow-lg"
            />
            <p className="max-w-xl mx-auto mt-4">
                Одна з найвідоміших робіт Ван Гога, написана у 1889 році. Картина зображує вигляд із
                вікна лікарні Сен-Ремі-де-Прованс, де перебував художник.
            </p>
        </section>
    );
}
