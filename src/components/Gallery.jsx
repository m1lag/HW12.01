export default function Gallery() {
    const images = [
        "https://upload.wikimedia.org/wikipedia/commons/3/31/Vincent_Willem_van_Gogh_128.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/0/0a/Vincent_van_Gogh_-_Sunflowers_-_VGM_F458.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/6/66/VanGogh-cafeterasse.jpg",
    ];

    return (
        <section className="py-10 text-center">
            <h2 className="text-3xl font-semibold mb-6">Галерея робіт</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
                {images.map((url, index) => (
                    <img
                        key={index}
                        src={url}
                        alt={`Картина ${index + 1}`}
                        className="rounded-xl shadow-md hover:scale-105 transition-transform"
                    />
                ))}
            </div>
        </section>
    );
}
