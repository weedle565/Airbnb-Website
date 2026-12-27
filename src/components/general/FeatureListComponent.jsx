export default function FeatureListComponent({ items }) {
    return (
        <ul className="w-full divide-y divide-[#2b2623]/20 border-b border-[#2b2623]/20 text-[#2b2623]">
            {items.map((item) => (
                <li key={item} className="w-full pt-[3vh]">
                    <p className="mx-auto max-w-md text-center text-sm sm:text-base italic text-[#4a3f35]">
                        {item}
                    </p>
                </li>
            ))}
        </ul>
    );
}
