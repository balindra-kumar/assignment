// src/components/ContentCard.jsx
export default function ContentCard({ item }) {
    // pricingOption को readable text में बदलना
    const pricingMap = ["Paid", "Free", "View Only"];
    const pricingText = pricingMap[item.pricingOption] || "Unknown";

    return (

        <div className="product-card">
            <img
                src={item.imagePath}
                alt={item.title}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
            />
            <div className="d-flex justify-content-between p-3 pb-1">
            <div>
                <h4>{item.creator}</h4>
                <p>{item.title}</p>
            </div>

            <div>
                <strong>{pricingText}</strong>
                {pricingText === "Paid" ? (
                    <p>${item.price}</p>
                ) : (
                    <p>{pricingText}</p>
                )}
            </div>
            </div>

        </div>

    );
}
